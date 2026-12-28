from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    mg_delivery_warning = fields.Boolean(
        string="Warn when the delivery date is a day off", default=True,
        help="Show a warning on sales orders whose delivery date falls on a week-end or a public holiday "
             "of the company working hours.")
