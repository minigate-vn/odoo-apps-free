from odoo import fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    mg_leave_guide = fields.Html(
        string="Time Off Instructions",
        translate=True,
        help="General instructions shown at the top of the Time Off Rules page.",
    )
