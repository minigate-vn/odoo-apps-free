from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    mg_activity_working_day = fields.Boolean(string="Activity deadlines on working days", default=True)
