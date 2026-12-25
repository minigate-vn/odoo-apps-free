from odoo import api, models

from .working_day import shift_to_working_day


class MailActivity(models.Model):
    _inherit = "mail.activity"

    @api.model_create_multi
    def create(self, vals_list):
        # only for deadlines computed by an automated action (flag set in ir_actions_server.py), never for dates typed by people
        if self.env.context.get("mg_activity_shift"):
            for vals in vals_list:
                if vals.get("date_deadline"):
                    vals["date_deadline"] = shift_to_working_day(self.env, vals["date_deadline"])
        return super().create(vals_list)


class MailActivityType(models.Model):
    _inherit = "mail.activity.type"

    def _get_date_deadline(self):
        """Deadline proposed from the activity type («Due in 3 days»), also used by chained activities."""
        deadline = super()._get_date_deadline()
        if self.delay_count:
            deadline = shift_to_working_day(self.env, deadline)
        return deadline


class MailActivityPlanTemplate(models.Model):
    _inherit = "mail.activity.plan.template"

    def _get_date_deadline(self, base_date=False):
        """Deadline of each activity of a plan: after the plan date → next working day, before it → previous one."""
        deadline = super()._get_date_deadline(base_date)
        if self.delay_count:
            deadline = shift_to_working_day(self.env, deadline, backwards=self.delay_from == "before_plan_date")
        return deadline
