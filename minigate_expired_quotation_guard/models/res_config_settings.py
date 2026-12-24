from odoo import fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    mg_expired_guard = fields.Boolean(related="company_id.mg_expired_guard", readonly=False)
