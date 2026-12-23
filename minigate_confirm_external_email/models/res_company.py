from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    mg_confirm_external = fields.Boolean(string="Ask before emailing people outside the company", default=True)
    mg_confirm_external_min = fields.Integer(
        string="Ask from this number of outside people",
        default=1,
        help="The question appears when at least this many people outside the company will receive the message.",
    )
