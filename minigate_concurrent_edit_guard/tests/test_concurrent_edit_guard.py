from odoo.exceptions import UserError
from odoo.tests import TransactionCase, tagged


@tagged("post_install", "-at_install", "minigate_concurrent_edit_guard")
class TestConcurrentEditGuard(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        group = cls.env.ref("base.group_partner_manager")
        cls.user_a = cls.env["res.users"].with_context(**{"no_reset_password": True}).create(
            {"name": "Alice Guard", "login": "alice_guard", "email": "alice_guard@example.com",
             "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id":
                 [(6, 0, [cls.env.ref("base.group_user").id, group.id])]}
        )
        cls.user_b = cls.env["res.users"].with_context(**{"no_reset_password": True}).create(
            {"name": "Bob Guard", "login": "bob_guard", "email": "bob_guard@example.com",
             "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id":
                 [(6, 0, [cls.env.ref("base.group_user").id, group.id])]}
        )
        cls.partner = cls.env["res.partner"].create({"name": "Guard Test Company"})
        cls.icp = cls.env["ir.config_parameter"].sudo()

    # --- helpers ---
    def _set_param(self, key, value):
        """Odoo 20 has typed setters, 17-19 only set_param(text)."""
        if isinstance(value, bool) and hasattr(self.icp, "set_bool"):
            self.icp.set_bool(key, value)
        elif hasattr(self.icp, "set_str"):
            self.icp.set_str(key, str(value))
        else:
            self.icp.set_param(key, str(value))
    def _open_as(self, user):
        """What the browser does when a form opens: read with the flag, keep the stamp."""
        res = self.partner.with_user(user).with_context(mg_edit_stamp=True).web_read({"name": {}})
        return res[0]["__mg_wd"]

    def _other_user_saves(self, user, name):
        """Simulate a save by `user` after the stamp was taken (one test = one transaction, so set the time by hand)."""
        self.env.cr.execute(
            "UPDATE res_partner SET name = %s, write_uid = %s, write_date = write_date + interval '5 seconds' WHERE id = %s",
            [name, user.id, self.partner.id],
        )
        self.partner.invalidate_recordset()

    def _save_as(self, user, stamp, name="Mine"):
        ctx = {"mg_edit_stamp": True}
        if stamp:
            ctx["mg_edit_wd"] = stamp
        return self.partner.with_user(user).with_context(**ctx).web_save({"name": name}, {"name": {}})

    # --- tests ---------------------------------------------------------------------------
    def test_stale_save_is_blocked_and_nothing_is_overwritten(self):
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        with self.assertRaises(UserError) as cm:
            self._save_as(self.user_a, stamp, "Alice overwrites")
        self.assertIn("Bob Guard", str(cm.exception))
        self.assertEqual(self.partner.name, "Bob was here")

    def test_message_is_translated_to_vietnamese(self):
        """The refusal text must come out in the user's language (vi.po entries need the odoo-python marker)."""
        if not self.env["res.lang"].search([("code", "=", "vi_VN"), ("active", "=", True)]):
            self.skipTest("vi_VN is not installed in this database")
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        with self.assertRaises(UserError) as cm:
            self.partner.with_user(self.user_a).with_context(
                lang="vi_VN", mg_edit_stamp=True, mg_edit_wd=stamp
            ).web_save({"name": "Alice overwrites"}, {"name": {}})
        self.assertIn("Chưa lưu gì của bạn", str(cm.exception))

    def test_fresh_save_works(self):
        stamp = self._open_as(self.user_a)
        res = self._save_as(self.user_a, stamp, "Alice saves")
        self.assertEqual(self.partner.name, "Alice saves")
        self.assertTrue(res[0]["__mg_wd"])  # new stamp comes back so the next save is checked too

    def test_reopen_after_other_save_works(self):
        self._other_user_saves(self.user_b, "Bob was here")
        stamp = self._open_as(self.user_a)  # Alice reloaded: she has seen Bob's change
        self._save_as(self.user_a, stamp, "Alice after reload")
        self.assertEqual(self.partner.name, "Alice after reload")

    def test_own_earlier_save_never_blocks(self):
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_a, "Alice in another tab")
        self._save_as(self.user_a, stamp, "Alice again")
        self.assertEqual(self.partner.name, "Alice again")

    def test_no_stamp_means_no_check(self):
        self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        self._save_as(self.user_a, None, "Script save")
        self.assertEqual(self.partner.name, "Script save")

    def test_switch_off(self):
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        self._set_param("minigate_concurrent_edit_guard.enabled", False)
        self._save_as(self.user_a, stamp, "Alice, guard off")
        self.assertEqual(self.partner.name, "Alice, guard off")

    def test_skipped_model(self):
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        self._set_param("minigate_concurrent_edit_guard.excluded_models", "sale.order, res.partner")
        self._save_as(self.user_a, stamp, "Alice, model skipped")
        self.assertEqual(self.partner.name, "Alice, model skipped")

    def test_extra_key_only_for_the_web_client_flag(self):
        plain = self.partner.with_user(self.user_a).web_read({"name": {}})
        self.assertNotIn("__mg_wd", plain[0])
        flagged = self.partner.with_user(self.user_a).with_context(mg_edit_stamp=True).web_read({"name": {}})
        self.assertIn("__mg_wd", flagged[0])

    def test_nested_x2many_records_get_no_extra_key(self):
        self.env["res.partner"].create({"name": "Child", "parent_id": self.partner.id})
        res = self.partner.with_user(self.user_a).with_context(mg_edit_stamp=True).web_read(
            {"name": {}, "child_ids": {"fields": {"name": {}}}}
        )
        self.assertIn("__mg_wd", res[0])
        for child in res[0]["child_ids"]:
            self.assertNotIn("__mg_wd", child)

    def test_empty_save_is_not_checked(self):
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        self.partner.with_user(self.user_a).with_context(mg_edit_wd=stamp).web_save({}, {"name": {}})

    def test_settings_screen_can_switch_it_off(self):
        """Odoo 17-19 delete a parameter set to False, and a missing one reads as «on»: unticking in Settings must still stick."""
        self.env["res.config.settings"].create({"mg_edit_guard_enabled": False}).execute()
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob was here")
        self._save_as(self.user_a, stamp, "Alice overwrites")  # not blocked: the guard is off
        self.assertEqual(self.partner.name, "Alice overwrites")
        self.env["res.config.settings"].create({"mg_edit_guard_enabled": True}).execute()
        stamp = self._open_as(self.user_a)
        self._other_user_saves(self.user_b, "Bob again")
        with self.assertRaises(UserError):
            self._save_as(self.user_a, stamp, "Alice again")
