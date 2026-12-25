from odoo import api, models

from .working_day import shift_to_working_day


class MailActivity(models.Model):
    _inherit = "mail.activity"

    @api.model
    def _calculate_date_deadline(self, activity_type, force_base_date=None):
        """Odoo 17: one helper computes the deadline of the activity type, of plans and of chained activities."""
        deadline = super()._calculate_date_deadline(activity_type, force_base_date=force_base_date)
        if activity_type and activity_type.delay_count:
            deadline = shift_to_working_day(self.env, deadline)
        return deadline

    @api.model_create_multi
    def create(self, vals_list):
        if self.env.context.get("mg_activity_shift"):
            for vals in vals_list:
                if vals.get("date_deadline"):
                    vals["date_deadline"] = shift_to_working_day(self.env, vals["date_deadline"])
        return super().create(vals_list)
