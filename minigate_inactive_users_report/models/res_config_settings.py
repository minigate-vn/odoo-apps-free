from odoo import fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    mg_inactive_days = fields.Integer(
        string="Inactive after (days)", default=60,
        config_parameter="minigate_inactive_users_report.days")
    mg_inactive_remind = fields.Boolean(
        string="Weekly reminder to administrators",
        config_parameter="minigate_inactive_users_report.remind")
