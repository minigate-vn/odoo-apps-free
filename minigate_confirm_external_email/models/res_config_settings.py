from odoo import fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    mg_confirm_external = fields.Boolean(related="company_id.mg_confirm_external", readonly=False)
    mg_confirm_external_min = fields.Integer(related="company_id.mg_confirm_external_min", readonly=False)
