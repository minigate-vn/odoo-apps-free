from odoo import api, fields, models

from .ir_http import PARAM_ENABLED, _param_bool, _param_set_bool


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    # Not a `config_parameter` field on purpose: Odoo 17-19 would delete the parameter when it is unticked,
    # and a missing parameter means «on». We read and write the parameter ourselves (see _param_set_bool).
    mg_readable_emails_enabled = fields.Boolean(string="Make faint email text readable", default=True)

    @api.model
    def get_values(self):
        res = super().get_values()
        # sudo: only administrators reach Settings; the parameter itself is not readable by normal users.
        res["mg_readable_emails_enabled"] = _param_bool(self.env["ir.config_parameter"].sudo(), PARAM_ENABLED, True)
        return res

    def set_values(self):
        super().set_values()
        # sudo: only administrators reach Settings; the parameter itself is not readable by normal users.
        _param_set_bool(self.env["ir.config_parameter"].sudo(), PARAM_ENABLED, self.mg_readable_emails_enabled)
