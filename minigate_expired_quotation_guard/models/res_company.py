from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    mg_expired_guard = fields.Boolean(string="Block confirming expired quotations", default=True)
