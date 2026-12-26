
from odoo.exceptions import AccessError, UserError
from odoo.tests import tagged
from odoo.tests.common import TransactionCase

MB = 1048576.0

@tagged("post_install", "-at_install")
class TestAttachmentStorage(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.partner = cls.env["res.partner"].create({"name": "Sunrise Furniture"})
        cls.pdf = b"%PDF-1.4 " + b"x" * 2_000_000
        cls.att_pdf = cls.env["ir.attachment"].create({
            "name": "big-contract.pdf", "raw": cls.pdf, "mimetype": "application/pdf",
            "res_model": "res.partner", "res_id": cls.partner.id,
        })
        cls.att_copy = cls.env["ir.attachment"].create({
            "name": "big-contract-copy.pdf", "raw": cls.pdf, "mimetype": "application/pdf",
            "res_model": "res.partner", "res_id": cls.partner.id,
        })
        cls.att_png = cls.env["ir.attachment"].create({
            "name": "photo.png", "raw": b"\x89PNG" + b"y" * 1000, "mimetype": "image/png",
            "res_model": "res.partner", "res_id": cls.partner.id,
        })
        cls.att_url = cls.env["ir.attachment"].create({"name": "link", "type": "url", "url": "https://example.com"})
        cls.att_loose = cls.env["ir.attachment"].create({
            "name": "notes.txt", "raw": b"hello", "mimetype": "text/plain",
        })
        cls.Report = cls.env["mg.attachment.storage"]

    def line(self, att):
        return self.Report.search([("attachment_id", "=", att.id)])

    def test_one_line_per_file_with_size(self):
        line = self.line(self.att_pdf)
        self.assertEqual(len(line), 1)
        self.assertEqual(line.name, "big-contract.pdf")
        self.assertEqual(line.res_model, "res.partner")
        self.assertEqual(line.model_id.model, "res.partner")
        self.assertAlmostEqual(line.size_mb, self.att_pdf.file_size / MB, places=2)
        self.assertEqual(line.month.day, 1)

    def test_url_attachments_are_left_out(self):
        self.assertFalse(self.line(self.att_url))

    def test_file_types(self):
        self.assertEqual(self.line(self.att_pdf).kind, "pdf")
        self.assertEqual(self.line(self.att_png).kind, "image")
        self.assertEqual(self.line(self.att_loose).kind, "text")

    def test_shared_file_counted_once_on_disk(self):
        a, b = self.line(self.att_pdf), self.line(self.att_copy)
        self.assertEqual(self.att_pdf.store_fname, self.att_copy.store_fname)
        self.assertTrue(a.shared and b.shared)
        self.assertAlmostEqual(a.size_mb + b.size_mb, 2 * self.att_pdf.file_size / MB, places=2)
        self.assertAlmostEqual(a.disk_mb + b.disk_mb, self.att_pdf.file_size / MB, places=2)
        self.assertFalse(self.line(self.att_png).shared)

    def test_grouped_totals(self):
        groups = self.Report._read_group([("res_model", "=", "res.partner"), ("res_id", "=", self.partner.id)],
                                          ["kind"], ["size_mb:sum", "disk_mb:sum"])
        pdf = next(g for g in groups if g[0] == "pdf")
        self.assertAlmostEqual(pdf[2], self.att_pdf.file_size / MB, places=2)
        self.assertAlmostEqual(pdf[1], 2 * self.att_pdf.file_size / MB, places=2)

    def test_storage_place(self):
        self.assertEqual(self.line(self.att_pdf).storage, "file" if self.att_pdf.store_fname else "db")

    def test_open_document(self):
        action = self.line(self.att_pdf).action_open_document()
        self.assertEqual((action["res_model"], action["res_id"]), ("res.partner", self.partner.id))
        with self.assertRaises(UserError):
            self.line(self.att_loose).action_open_document()

    def test_deleted_document(self):
        # a file whose document no longer exists (left behind by a module or an import)
        gone = self.env["res.partner"].search([], order="id desc", limit=1).id + 1000
        att = self.env["ir.attachment"].create({"name": "a.txt", "raw": b"abc", "res_model": "res.partner", "res_id": gone})
        with self.assertRaises(UserError):
            self.line(att).action_open_document()

    def test_read_only(self):
        line = self.line(self.att_pdf)
        with self.assertRaises(Exception):
            with self.env.cr.savepoint():
                line.write({"name": "renamed"})
        self.assertTrue(self.att_pdf.exists())

    def test_only_administrators(self):
        user = self.env["res.users"].create({
            "name": "Mai Tran", "login": "mai_storage_test",
            "group_ids" if "group_ids" in self.env["res.users"]._fields else "groups_id":
                [(6, 0, [self.env.ref("base.group_user").id])],
        })
        with self.assertRaises(AccessError):
            self.Report.with_user(user).search([])
        viewer = self.env.ref("minigate_attachment_storage_report.group_mg_storage_viewer")
        menu = self.env.ref("minigate_attachment_storage_report.menu_mg_storage_root")
        self.assertIn(viewer, menu.sudo()["group_ids" if "group_ids" in menu._fields else "groups_id"])
        admin_groups = self.env.ref("base.user_admin")["all_group_ids" if "all_group_ids" in self.env["res.users"]._fields else "groups_id"]
        self.assertIn(viewer, admin_groups)

    def test_it_person_with_group_only(self):
        viewer = self.env.ref("minigate_attachment_storage_report.group_mg_storage_viewer")
        gf = "group_ids" if "group_ids" in self.env["res.users"]._fields else "groups_id"
        user = self.env["res.users"].create({
            "name": "Ken IT", "login": "ken_storage_test",
            gf: [(6, 0, [self.env.ref("base.group_user").id, viewer.id])],
        })
        self.assertTrue(self.Report.with_user(user).search([("attachment_id", "=", self.att_pdf.id)]))
