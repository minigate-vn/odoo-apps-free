from markupsafe import Markup

from odoo.tests import HttpCase, TransactionCase, tagged

PARAM = "minigate_readable_incoming_emails.enabled"
# An email written in dark mode: dark page, white text. Odoo keeps the white text but drops the dark page.
DARK_MODE_EMAIL = (
    '<html><body style="background:#1e1e1e" bgcolor="#1e1e1e">'
    '<div style="background:#1e1e1e;color:#ffffff">Hello, please send the price list.</div>'
    "</body></html>"
)
RAW_EMAIL = """From: Customer <customer@example.com>
To: sales@example.com
Subject: Price list please
Message-ID: <mg-rie-test-1@example.com>
MIME-Version: 1.0
Content-Type: text/html; charset=utf-8

""" + DARK_MODE_EMAIL


def _set(icp, value):
    """Odoo 20 has typed setters, 17-19 only set_param(text)."""
    if hasattr(icp, "set_bool"):
        icp.set_bool(PARAM, value)
    else:
        icp.set_param(PARAM, str(value))


@tagged("post_install", "-at_install", "minigate_readable_incoming_emails")
class TestReadableIncomingEmails(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.icp = cls.env["ir.config_parameter"].sudo()
        cls.group_key = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"

    def _flag(self, user=None):
        return self.env["ir.http"].with_user(user or self.env.user)._mg_readable_emails_flag()

    def test_flag_is_on_by_default(self):
        self.assertTrue(self._flag())

    def test_flag_can_be_switched_off_and_on(self):
        _set(self.icp, False)
        self.assertFalse(self._flag())
        _set(self.icp, True)
        self.assertTrue(self._flag())

    def test_normal_user_gets_the_flag_without_system_rights(self):
        """An ordinary employee cannot read system parameters, but the web client still needs the flag."""
        user = self.env["res.users"].with_context(**{"no_reset_password": True}).create({
            "name": "Plain Employee", "login": "plain_employee_rie", "email": "plain.rie@example.com",
            self.group_key: [(6, 0, [self.env.ref("base.group_user").id])],
        })
        _set(self.icp, False)
        self.assertFalse(self._flag(user))
        _set(self.icp, True)
        self.assertTrue(self._flag(user))

    def test_settings_screen_saves_the_flag(self):
        """Through the real Settings screen (lesson 10/12: unticking must really switch it off on 17-19)."""
        self.env["res.config.settings"].create({"mg_readable_emails_enabled": False}).execute()
        self.assertFalse(self._flag())
        self.env["res.config.settings"].create({"mg_readable_emails_enabled": True}).execute()
        self.assertTrue(self._flag())

    def test_settings_screen_shows_the_current_value(self):
        _set(self.icp, False)
        values = self.env["res.config.settings"].default_get(["mg_readable_emails_enabled"])
        self.assertFalse(values["mg_readable_emails_enabled"])

    def test_stored_email_is_not_changed(self):
        """The app only changes the screen: a received email is stored exactly as Odoo stores it without the app."""
        partner = self.env["res.partner"].create({"name": "Sunrise Furniture Co."})
        msg = partner.message_post(body=Markup(DARK_MODE_EMAIL), message_type="email")
        self.assertIn("#ffffff", str(msg.body))
        self.assertNotIn("data-mg-rie", str(msg.body))

    def test_why_the_app_is_needed(self):
        """The problem the app solves, on this Odoo version: a dark-mode email received through the normal
        incoming mail path keeps its white text but loses the dark background."""
        res_id = self.env["mail.thread"].message_process("res.partner", RAW_EMAIL)
        msg = self.env["mail.message"].search([("message_id", "=", "<mg-rie-test-1@example.com>")], limit=1)
        self.assertTrue(msg, "the email was not received (res_id %s)" % res_id)
        body = str(msg.body).replace(" ", "")
        self.assertIn("pricelist", body)
        self.assertIn("color:#ffffff", body)
        self.assertNotIn("background:#1e1e1e", body)
        self.assertNotIn("<body", body)

    def test_vietnamese_label_is_translated(self):
        """The Settings text must come out in Vietnamese (vi.po)."""
        if not self.env["res.lang"].search([("code", "=", "vi_VN"), ("active", "=", True)]):
            self.skipTest("vi_VN is not installed in this database")
        field = self.env["res.config.settings"].with_context(lang="vi_VN").fields_get(["mg_readable_emails_enabled"])
        self.assertEqual(field["mg_readable_emails_enabled"]["string"], "Làm rõ chữ mờ trong thư")

    def test_guide_menu_exists(self):
        self.assertTrue(self.env.ref("minigate_readable_incoming_emails.menu_guide").exists())


@tagged("post_install", "-at_install", "minigate_readable_incoming_emails")
class TestReadableIncomingEmailsPage(HttpCase):
    """The flag really reaches the browser: it is part of the page the web client starts from."""

    def _page(self):
        self.authenticate("admin", "admin")
        return self.url_open("/web").text

    def test_page_carries_the_flag_on(self):
        _set(self.env["ir.config_parameter"].sudo(), True)
        self.assertIn('"mg_readable_emails": true', self._page())

    def test_page_carries_the_flag_off(self):
        _set(self.env["ir.config_parameter"].sudo(), False)
        self.assertIn('"mg_readable_emails": false', self._page())
