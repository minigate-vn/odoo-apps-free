from odoo.exceptions import AccessError
from odoo.tests import TransactionCase, tagged


@tagged("post_install", "-at_install", "minigate_confirm_external_email")
class TestConfirmExternal(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.group_key = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"
        Users = cls.env["res.users"].with_context(**{"no_reset_password": True, "mail_create_nosubscribe": True})
        cls.company = cls.env.company
        cls.employee = Users.create({
            "name": "Mai Tran", "login": "mg_ce_mai", "email": "mai@mycompany.example",
            cls.group_key: [(6, 0, [cls.env.ref("base.group_user").id])],
            "company_id": cls.company.id, "company_ids": [(6, 0, cls.company.ids)],
        })
        cls.colleague = Users.create({
            "name": "Bob Le", "login": "mg_ce_bob", "email": "bob@mycompany.example",
            cls.group_key: [(6, 0, [cls.env.ref("base.group_user").id])],
        })
        cls.portal = Users.create({
            "name": "Paul Portal", "login": "mg_ce_paul", "email": "paul@customer.example",
            cls.group_key: [(6, 0, [cls.env.ref("base.group_portal").id])],
        })
        Partner = cls.env["res.partner"].with_context(mail_create_nosubscribe=True)
        cls.anna = Partner.create({"name": "Anna Wilson", "email": "anna@customer.example"})
        cls.carl = Partner.create({"name": "Carl Quiet", "email": "carl@customer.example"})
        cls.doc = Partner.create({"name": "Sunrise Furniture", "is_company": True, "email": "info@sunrise.example"})
        cls.comment = cls.env.ref("mail.mt_comment")
        cls.note = cls.env.ref("mail.mt_note")
        cls.doc.message_subscribe(partner_ids=[cls.anna.id, cls.colleague.partner_id.id, cls.portal.partner_id.id])
        # Carl follows the document but not the «Discussions» subtype: Odoo does not email him
        cls.doc.message_subscribe(partner_ids=[cls.carl.id], subtype_ids=[cls.note.id])

    def check(self, partner_ids=(), emails=(), user=None, record=None):
        record = record or self.doc
        return self.env["res.users"].with_user(user or self.employee).mg_confirm_external_check(
            record._name, record.id, list(partner_ids), list(emails))

    def names(self, res):
        return [p["name"] for p in res["recipients"]]

    # ------------------------------------------------------------------ who is in the list
    def test_followers_outside_are_listed(self):
        res = self.check()
        self.assertTrue(res["ask"])
        self.assertEqual(self.names(res), ["Anna Wilson", "Paul Portal"])  # not Bob (internal), not Carl (no subtype)
        self.assertEqual(res["recipients"][0]["email"], "anna@customer.example")

    def test_mentioned_partner_and_new_address(self):
        other = self.env["res.partner"].create({"name": "Zoe Mention", "email": "zoe@other.example"})
        res = self.check(partner_ids=[other.id], emails=["new.person@other.example"])
        self.assertEqual(res["total"], 4)
        self.assertIn("Zoe Mention", self.names(res))
        self.assertIn("new.person@other.example", self.names(res))

    def test_only_colleagues_no_question(self):
        self.doc.message_unsubscribe(partner_ids=[self.anna.id, self.portal.partner_id.id])
        res = self.check(partner_ids=[self.colleague.partner_id.id])
        self.assertFalse(res["ask"])
        self.assertEqual(res["total"], 0)

    def test_author_is_not_listed(self):
        """A customer contact who writes from their own user is never in their own list."""
        self.doc.message_unsubscribe(partner_ids=[self.anna.id])
        res = self.check(user=self.portal)  # portal users do not get the check at all
        self.assertFalse(res["ask"])

    def test_same_as_what_odoo_really_sends(self):
        """The list is what Odoo notifies when the message is really posted."""
        other = self.env["res.partner"].create({"name": "Zoe Mention", "email": "zoe@other.example"})
        res = self.check(partner_ids=[other.id])
        # sudo: the employee may not write contacts; the author stays the employee (same uid)
        msg = self.doc.with_user(self.employee).sudo().message_post(
            body="Hello", message_type="comment", subtype_xmlid="mail.mt_comment", partner_ids=[other.id])
        notified = msg.sudo().notification_ids.res_partner_id.filtered(lambda p: p.partner_share)
        self.assertEqual(sorted(notified.mapped("name")), sorted(self.names(res)))

    # ------------------------------------------------------------------ settings
    def test_personal_switch(self):
        self.employee.with_user(self.employee).write({"mg_confirm_external_off": True})
        self.assertFalse(self.check()["ask"])
        self.employee.with_user(self.employee).write({"mg_confirm_external_off": False})
        self.assertTrue(self.check()["ask"])

    def test_company_switch_and_minimum(self):
        self.company.mg_confirm_external_min = 3
        self.assertFalse(self.check()["ask"])  # 2 people outside < 3
        self.company.mg_confirm_external_min = 2
        self.assertTrue(self.check()["ask"])
        self.company.mg_confirm_external = False
        self.assertFalse(self.check()["ask"])

    def test_settings_screen(self):
        settings = self.env["res.config.settings"].create({"mg_confirm_external": False, "mg_confirm_external_min": 4})
        settings.execute()
        self.assertFalse(self.env.company.mg_confirm_external)
        self.assertEqual(self.env.company.mg_confirm_external_min, 4)

    def test_second_company_has_its_own_setting(self):
        other_co = self.env["res.company"].create({"name": "MG Second Co"})
        self.assertTrue(other_co.mg_confirm_external)
        self.company.mg_confirm_external = False
        self.employee.write({"company_ids": [(4, other_co.id)], "company_id": other_co.id})
        res = self.env["res.users"].with_user(self.employee).with_company(other_co).mg_confirm_external_check(
            self.doc._name, self.doc.id, [], [])
        self.assertTrue(res["ask"])

    # ------------------------------------------------------------------ safety
    def test_document_the_user_cannot_read(self):
        other_co = self.env["res.company"].create({"name": "MG Hidden Co"})
        hidden = self.env["res.partner"].create({"name": "Hidden Customer", "company_id": other_co.id})
        with self.assertRaises(AccessError):
            self.check(record=hidden)

    def test_not_a_document_with_messages(self):
        res = self.env["res.users"].with_user(self.employee).mg_confirm_external_check("res.lang", 1, [], [])
        self.assertFalse(res["ask"])
        res = self.env["res.users"].with_user(self.employee).mg_confirm_external_check("no.such.model", 1, [], [])
        self.assertFalse(res["ask"])

    # ------------------------------------------------------------------ full email window
    def test_email_window_yellow_line(self):
        composer = self.env["mail.compose.message"].with_user(self.employee).with_context(
            default_model="res.partner", default_res_ids=[self.doc.id], default_composition_mode="comment",
        ).create({"body": "<p>Hello</p>"})
        self.assertIn("Anna Wilson <anna@customer.example>", composer.mg_external_warning)
        self.assertIn("Paul Portal", composer.mg_external_warning)
        self.assertNotIn("Bob Le", composer.mg_external_warning)
        log = self.env["mail.compose.message"].with_user(self.employee).with_context(
            default_model="res.partner", default_res_ids=[self.doc.id], default_composition_mode="comment",
            default_subtype_id=self.note.id,
        ).create({"body": "<p>Internal</p>"})
        self.assertFalse(log.mg_external_warning)
