from markupsafe import Markup

from odoo import _, api, fields, models, tools

PARAM_DAYS = "minigate_inactive_users_report.days"
PARAM_REMIND = "minigate_inactive_users_report.remind"


class MgInactiveUser(models.Model):
    """One line per active internal user with the date of the last login, read straight from the database.
    A user who never logged in counts the days since the account was created."""
    _name = "mg.inactive.user"
    _description = "Inactive user"
    _auto = False
    _order = "days_since desc, name"
    _rec_name = "name"

    user_id = fields.Many2one("res.users", string="User", readonly=True)
    name = fields.Char(readonly=True)
    login = fields.Char(readonly=True)
    company_id = fields.Many2one("res.company", string="Company", readonly=True)
    created_on = fields.Datetime(string="Account created", readonly=True)
    last_login = fields.Datetime(string="Last login", readonly=True)
    never = fields.Boolean(string="Never logged in", readonly=True)
    days_since = fields.Integer(string="Days idle", readonly=True,
                                help="Days since the last login, or since the account was created when the user never logged in.")

    def init(self):
        tools.drop_view_if_exists(self.env.cr, self._table)
        # only the table name and a fixed query, no value from users
        self.env.cr.execute(f"""
            CREATE OR REPLACE VIEW {self._table} AS (
                SELECT u.id AS id, u.id AS user_id, p.name AS name, u.login AS login, u.company_id AS company_id,
                       u.create_date AS created_on, l.last_login AS last_login, l.last_login IS NULL AS never,
                       (now() AT TIME ZONE 'UTC')::date - COALESCE(l.last_login, u.create_date)::date AS days_since
                  FROM res_users u
                  JOIN res_partner p ON p.id = u.partner_id
                  LEFT JOIN (SELECT create_uid, max(create_date) AS last_login FROM res_users_log GROUP BY create_uid) l
                         ON l.create_uid = u.id
                 WHERE u.active AND NOT u.share AND u.id != 1
            )""")

    def action_open_user(self):
        self.ensure_one()
        return {
            "type": "ir.actions.act_window",
            "res_model": "res.users",
            "res_id": self.user_id.id,
            "views": [(False, "form")],
            "target": "current",
        }

    @api.model
    def _mg_param(self, key, kind):
        """Read a setting: Odoo 17-19 get_param (text), Odoo 20 get_bool / get_int."""
        icp = self.env["ir.config_parameter"].sudo()  # settings are stored as system parameters
        if hasattr(icp, "get_param"):
            value = icp.get_param(key)
            if kind == "bool":
                # Odoo removes the parameter when the box is unticked in Settings: missing = off (installed as on)
                return value not in (None, False, "False", "0", "")
            try:
                return int(value)
            except (TypeError, ValueError):
                return None
        return icp.get_bool(key) if kind == "bool" else icp.get_int(key, None)

    @api.model
    def _mg_days(self):
        days = self._mg_param(PARAM_DAYS, "int")
        return max(1, days) if days else 60

    @api.model
    def _mg_cron_remind(self):
        """Weekly: tell the administrators, inside Odoo, which users did not log in for the chosen number of days.
        Nothing is locked or changed."""
        if not self._mg_param(PARAM_REMIND, "bool"):
            return False
        days = self._mg_days()
        lines = self.sudo().search([("days_since", ">=", days)])  # cron job: read the report for the reminder
        if not lines:
            return False
        admins = self.env["res.users"].sudo().search([("share", "=", False)]).filtered(  # cron job: find the administrators
            lambda u: u.id != 1 and u.has_group("base.group_system"))
        if not admins:
            return False
        rows = Markup("").join(
            Markup("<li>%s (%s): %s</li>") % (
                line.name, line.login,
                _("never logged in") if line.never else _("%(days)s days", days=line.days_since))
            for line in lines[:50])
        more = len(lines) - 50
        body = Markup("<p>%s</p><ul>%s</ul>") % (
            _("%(count)s users did not log in for %(days)s days or more. Check whether they still need their account "
              "(Settings › Users & Companies › Inactive Users).", count=len(lines), days=days), rows)
        if more > 0:
            body += Markup("<p>%s</p>") % _("…and %(more)s more.", more=more)
        self.env["mail.thread"].sudo().message_notify(  # cron job: notify the administrators
            partner_ids=admins.partner_id.ids,
            subject=_("Inactive users: %(count)s", count=len(lines)),
            body=body,
        )
        return True
