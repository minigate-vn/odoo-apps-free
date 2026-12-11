from odoo import api, fields, models

from .base import PARAM_ENABLED, _param_bool, _param_set_bool


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    # Not a `config_parameter` field on purpose: Odoo 17-19 would delete the parameter when it is unticked,
    # and a missing parameter means «on», so the switch could never be turned off from the Settings screen.
    mg_edit_guard_enabled = fields.Boolean(string="Warn before overwriting", default=True)
    mg_edit_guard_excluded_models = fields.Char(
        string="Skip these models",
        config_parameter="minigate_concurrent_edit_guard.excluded_models",
        help="Technical names separated by commas, for example: sale.order,res.partner",
    )

    @api.model
    def get_values(self):
        res = super().get_values()
        # sudo: only administrators reach Settings; the parameter itself is not readable by normal users.
        res["mg_edit_guard_enabled"] = _param_bool(self.env["ir.config_parameter"].sudo(), PARAM_ENABLED, True)
        return res

    def set_values(self):
        super().set_values()
        # sudo: only administrators reach Settings; the parameter itself is not readable by normal users.
        _param_set_bool(self.env["ir.config_parameter"].sudo(), PARAM_ENABLED, self.mg_edit_guard_enabled)
