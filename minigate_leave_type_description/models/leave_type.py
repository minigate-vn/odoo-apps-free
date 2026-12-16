from odoo import fields, models


class LeaveType(models.Model):
    _inherit = "hr.work.entry.type"

    mg_description = fields.Html(
        string="Detailed Description",
        translate=True,
        help="When to use this type, papers to bring, how many days before to ask... "
             "Shown on the time off request when this type is chosen, and on the Time Off Rules page.",
    )
