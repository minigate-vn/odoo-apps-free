from datetime import timedelta

from odoo import fields
from odoo.exceptions import AccessError
from odoo.tests import tagged
from odoo.tests.common import TransactionCase


@tagged("post_install", "-at_install")
class TestInactiveUsers(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.gf = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"
        internal = cls.env.ref("base.group_user")

        def user(login, groups=None):
            return cls.env["res.users"].with_context(**{"no_reset_password": True}).create({
                "name": login.title(), "login": login, cls.gf: [(6, 0, (groups or internal).ids)]})
        cls.old = user("mg_old")
        cls.recent = user("mg_recent")
        cls.never = user("mg_never")
        cls.portal = user("mg_portal", cls.env.ref("base.group_portal"))
        cls.login_days_ago(cls.old, 120)
        cls.login_days_ago(cls.recent, 2)
        cls.login_days_ago(cls.portal, 200)
        now = fields.Datetime.now()
        cls.env.cr.execute("UPDATE res_users SET create_date = %s WHERE id = %s", (now - timedelta(days=75), cls.never.id))
        cls.Report = cls.env["mg.inactive.user"]

    @classmethod
    def login_days_ago(cls, user, days):
        log = cls.env["res.users.log"].with_user(user).sudo().create({})  # like Odoo at login: the log belongs to the user
        cls.env.cr.execute("UPDATE res_users_log SET create_date = %s WHERE id = %s",
                           (fields.Datetime.now() - timedelta(days=days), log.id))

    def set_param(self, key, value):
        icp = self.env["ir.config_parameter"].sudo()
        if hasattr(icp, "set_param"):
            icp.set_param(key, value)
        elif isinstance(value, bool):
            icp.set_bool(key, value)
        else:
            icp.set_int(key, int(value))

    def line(self, user):
        return self.Report.search([("user_id", "=", user.id)])

    def test_days_since_last_login(self):
        self.assertEqual(self.line(self.old).days_since, 120)
        self.assertFalse(self.line(self.old).never)
        self.assertEqual(self.line(self.recent).days_since, 2)

    def test_never_logged_in_counts_from_creation(self):
        line = self.line(self.never)
        self.assertTrue(line.never)
        self.assertFalse(line.last_login)
        self.assertEqual(line.days_since, 75)

    def test_only_active_internal_users(self):
        self.assertFalse(self.line(self.portal))
        self.assertFalse(self.Report.search([("user_id", "=", 1)]))
        self.old.active = False
        self.assertFalse(self.line(self.old))

    def test_filter_by_days(self):
        users = self.Report.search([("days_since", ">=", 60)]).user_id
        self.assertIn(self.old, users)
        self.assertIn(self.never, users)
        self.assertNotIn(self.recent, users)

    def test_latest_login_wins(self):
        self.login_days_ago(self.old, 10)
        self.assertEqual(self.line(self.old).days_since, 10)

    def test_open_user(self):
        action = self.line(self.old).action_open_user()
        self.assertEqual((action["res_model"], action["res_id"]), ("res.users", self.old.id))

    def test_only_viewers(self):
        with self.assertRaises(AccessError):
            self.Report.with_user(self.recent).search([])
        viewer = self.env.ref("minigate_inactive_users_report.group_mg_inactive_viewer")
        self.recent.write({self.gf: [(4, viewer.id)]})
        self.assertTrue(self.Report.with_user(self.recent).search([("user_id", "=", self.old.id)]))

    def test_nothing_changed_on_users(self):
        self.Report._mg_cron_remind()
        self.assertTrue(self.old.active and self.never.active)

    def _reminders(self):
        # the reminder is written in the administrator's language: find it by the login listed in it
        return self.env["mail.message"].search([("body", "ilike", "mg_old"), ("model", "=", False)])

    def test_weekly_reminder_to_admins(self):
        before = self._reminders()
        self.set_param("minigate_inactive_users_report.days", "60")
        self.assertTrue(self.Report._mg_cron_remind())
        msg = self._reminders() - before
        self.assertEqual(len(msg), 1)
        self.assertIn(self.env.ref("base.user_admin").partner_id, msg.partner_ids)
        self.assertNotIn(self.recent.partner_id, msg.partner_ids)
        self.assertIn("Mg_Old", msg.body)
        self.assertIn("Mg_Never", msg.body)
        self.assertNotIn("Mg_Recent", msg.body)
        self.assertTrue(msg.subject)

    def test_reminder_off_or_nobody(self):
        before = self._reminders()
        self.set_param("minigate_inactive_users_report.remind", False)
        self.assertFalse(self.Report._mg_cron_remind())
        self.set_param("minigate_inactive_users_report.remind", True)
        self.set_param("minigate_inactive_users_report.days", "100000")
        self.assertFalse(self.Report._mg_cron_remind())
        self.assertEqual(self._reminders(), before)

    def test_settings_and_cron(self):
        settings = self.env["res.config.settings"].create({})
        self.assertTrue(settings.mg_inactive_remind)
        self.assertEqual(settings.mg_inactive_days, 60)
        cron = self.env.ref("minigate_inactive_users_report.cron_remind")
        self.assertTrue(cron.active)
        self.assertEqual(cron.interval_type, "weeks")
