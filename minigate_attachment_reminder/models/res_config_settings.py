from odoo import api, fields, models

from .res_users import DEFAULT_KEYWORDS, PARAM_KEYWORDS, _get_str, is_enabled, set_settings


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    # Not `config_parameter` fields: Odoo 20 does not accept a multi-line text there, and Odoo 17-19 delete a
    # parameter that is unticked. The values are read and written in get_values / set_values below.
    mg_attachment_reminder_enabled = fields.Boolean(string="Ask before sending without the file", default=True)
    mg_attachment_reminder_keywords = fields.Text(
        string="Words that mean a file is attached",
        default=DEFAULT_KEYWORDS,
        help="One word or phrase per line. Upper or lower case does not matter. Leave empty to use the default list.",
    )

    @api.model
    def get_values(self):
        res = super().get_values()
        # sudo: only administrators reach Settings; the parameters themselves are not readable by normal users.
        res["mg_attachment_reminder_enabled"] = is_enabled(self.env)
        icp = self.env["ir.config_parameter"].sudo()  # system parameter, admin Settings only
        res["mg_attachment_reminder_keywords"] = _get_str(icp, PARAM_KEYWORDS, "") or DEFAULT_KEYWORDS
        return res

    def set_values(self):
        super().set_values()
        set_settings(self.env, self.mg_attachment_reminder_enabled, self.mg_attachment_reminder_keywords)
