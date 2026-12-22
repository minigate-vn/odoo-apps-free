from odoo.tests import TransactionCase, tagged

from ..models.res_users import DEFAULT_KEYWORDS, PARAM_DISABLED, PARAM_KEYWORDS, _get_str, new_text


@tagged("post_install", "-at_install", "minigate_attachment_reminder")
class TestAttachmentReminder(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        group_key = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"
        cls.employee = cls.env["res.users"].with_context(**{"no_reset_password": True}).create({
            "name": "Plain Employee", "login": "mg_ar_employee", "email": "mg.ar.employee@example.com",
            group_key: [(6, 0, [cls.env.ref("base.group_user").id])],
        })
        cls.portal = cls.env["res.users"].with_context(**{"no_reset_password": True}).create({
            "name": "Portal Customer", "login": "mg_ar_portal", "email": "mg.ar.portal@example.com",
            group_key: [(6, 0, [cls.env.ref("base.group_portal").id])],
        })

    def check(self, body, user=None):
        return self.env["res.users"].with_user(user or self.employee).mg_attachment_reminder_check(body)

    def settings(self, **vals):
        self.env["res.config.settings"].create(vals).execute()

    # ------------------------------------------------------------------ what is found
    def test_english_and_vietnamese_defaults(self):
        self.assertEqual(self.check("Please find the quotation attached."), "attached")
        self.assertEqual(self.check("<p>Dear Anna,</p><p>The price list is in the <b>attachment</b>.</p>"), "attachment")
        self.assertEqual(self.check("<p>Em gửi anh báo giá <i>Đính kèm</i> ạ</p>"), "đính kèm")

    def test_whole_words_only(self):
        self.assertFalse(self.check("The detached house is ready."))
        self.assertFalse(self.check("Hello, see you on Friday."))
        self.assertFalse(self.check(""))
        self.assertFalse(self.check(False))

    def test_quoted_email_and_signature_are_ignored(self):
        body = (
            "<p>Thanks, noted.</p>"
            '<blockquote><p>Please find the contract attached.</p></blockquote>'
            '<div data-o-mail-quote="1">-- <br>Bob, files attached on request</div>'
            '<div class="o_mail_signature">See attached terms</div>'
        )
        self.assertFalse(self.check(body))
        self.assertEqual(new_text(body).strip(), "Thanks, noted.")

    def test_portal_user_gets_nothing(self):
        self.assertFalse(self.check("Please find attached", self.portal))

    # ------------------------------------------------------------------ settings
    def test_switch_off_and_on(self):
        self.settings(mg_attachment_reminder_enabled=False)
        self.assertFalse(self.check("Please find attached"))
        self.assertFalse(self.env["res.config.settings"].create({}).mg_attachment_reminder_enabled)
        self.settings(mg_attachment_reminder_enabled=True)
        self.assertEqual(self.check("Please find attached"), "attached")
        self.assertTrue(self.env["res.config.settings"].create({}).mg_attachment_reminder_enabled)

    def test_own_words(self):
        self.settings(mg_attachment_reminder_keywords="Pièce jointe\n  ci-joint  \n\n")
        self.assertEqual(self.check("Voici le devis ci-joint"), "ci-joint")
        self.assertFalse(self.check("Please find attached"))  # own list replaces the default one
        self.assertEqual(
            self.env["res.config.settings"].create({}).mg_attachment_reminder_keywords, "Pièce jointe\nci-joint"
        )
        # empty → back to the default list, and the parameter is not kept
        self.settings(mg_attachment_reminder_keywords=False)
        self.assertEqual(self.check("Please find attached"), "attached")
        self.assertEqual(self.env["res.config.settings"].create({}).mg_attachment_reminder_keywords, DEFAULT_KEYWORDS)
        self.assertFalse(_get_str(self.env["ir.config_parameter"].sudo(), PARAM_KEYWORDS))

    def test_default_list_is_not_stored(self):
        self.settings(mg_attachment_reminder_enabled=True)
        icp = self.env["ir.config_parameter"].sudo()
        self.assertFalse(_get_str(icp, PARAM_KEYWORDS))
        self.assertFalse(_get_str(icp, PARAM_DISABLED))

    # ------------------------------------------------------------------ files added by an email template count
    def test_template_file_becomes_an_attachment_of_the_email_window(self):
        """The browser counts the files of the email window: a file added by the email template must be there."""
        partner = self.env["res.partner"].create({"name": "Anna Wilson", "email": "anna@example.com"})
        doc = self.env["ir.attachment"].create({"name": "price-list.txt", "raw": b"chair 120"})
        template = self.env["mail.template"].create({
            "name": "MG price list", "model_id": self.env.ref("base.model_res_partner").id,
            "subject": "Price list", "body_html": "<p>Please find the price list attached.</p>",
            "attachment_ids": [(6, 0, doc.ids)],
        })

        def window():
            return self.env["mail.compose.message"].with_context(
                default_model="res.partner", default_res_ids=[partner.id], default_composition_mode="comment",
                default_template_id=template.id,
            ).create({})

        composer = window()
        self.assertIn("attached", str(composer.body))
        self.assertTrue(composer.attachment_ids, "the file of the template is in the email window before sending")
        # same template without its file: the window has no file and the text mentions one, the browser asks
        template.attachment_ids = False
        empty = window()
        self.assertFalse(empty.attachment_ids)
        self.assertEqual(self.check(empty.body), "attached")
