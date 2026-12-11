from odoo.tests import HttpCase, TransactionCase, tagged

PARAM = "minigate_date_format_with_year.enabled"


def _set(icp, value):
    """Odoo 20 has typed setters, 17-19 only set_param(text)."""
    if hasattr(icp, "set_bool"):
        icp.set_bool(PARAM, value)
    else:
        icp.set_param(PARAM, str(value))


@tagged("post_install", "-at_install", "minigate_date_format_with_year")
class TestDateFormatWithYear(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.icp = cls.env["ir.config_parameter"].sudo()
        cls.group_key = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"

    def _flag(self, user=None):
        return self.env["ir.http"].with_user(user or self.env.user)._mg_date_year_flag()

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
            "name": "Plain Employee", "login": "plain_employee", "email": "plain@example.com",
            self.group_key: [(6, 0, [self.env.ref("base.group_user").id])],
        })
        _set(self.icp, False)
        self.assertFalse(self._flag(user))
        _set(self.icp, True)
        self.assertTrue(self._flag(user))

    def test_settings_screen_saves_the_flag(self):
        self.env["res.config.settings"].create({"mg_date_year_enabled": False}).execute()
        self.assertFalse(self._flag())
        self.env["res.config.settings"].create({"mg_date_year_enabled": True}).execute()
        self.assertTrue(self._flag())

    def test_settings_screen_shows_the_current_value(self):
        _set(self.icp, False)
        fields_ = self.env["res.config.settings"].default_get(["mg_date_year_enabled"])
        self.assertFalse(fields_["mg_date_year_enabled"])

    def test_vietnamese_label_is_translated(self):
        """The Settings text must come out in Vietnamese (vi.po)."""
        if not self.env["res.lang"].search([("code", "=", "vi_VN"), ("active", "=", True)]):
            self.skipTest("vi_VN is not installed in this database")
        field = self.env["res.config.settings"].with_context(lang="vi_VN").fields_get(["mg_date_year_enabled"])
        self.assertEqual(field["mg_date_year_enabled"]["string"], "Luôn hiện năm trong ngày")

    def test_guide_menu_exists(self):
        self.assertTrue(self.env.ref("minigate_date_format_with_year.menu_guide").exists())


@tagged("post_install", "-at_install", "minigate_date_format_with_year")
class TestDateFormatWithYearPage(HttpCase):
    """The flag really reaches the browser: it is part of the page the web client starts from."""

    def _page(self):
        self.authenticate("admin", "admin")
        return self.url_open("/web").text

    def test_page_carries_the_flag_on(self):
        _set(self.env["ir.config_parameter"].sudo(), True)
        self.assertIn('"mg_date_year": true', self._page())

    def test_page_carries_the_flag_off(self):
        _set(self.env["ir.config_parameter"].sudo(), False)
        self.assertIn('"mg_date_year": false', self._page())
