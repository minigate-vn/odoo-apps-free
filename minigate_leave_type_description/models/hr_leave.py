from datetime import timedelta

import pytz

from odoo import _, fields, models
from odoo.exceptions import ValidationError
from odoo.tools import format_date


# The time off type of a request: Odoo 17–19 hr.leave.type (holiday_status_id), Odoo 20 hr.work.entry.type (work_entry_type_id)
TYPE_FIELD = "work_entry_type_id"


class HrLeave(models.Model):
    _inherit = "hr.leave"

    mg_type_description = fields.Html(string="About this type", related=f"{TYPE_FIELD}.mg_description", readonly=True)

    # ------------------------------------------------------------------ clear message when approval is blocked
    def _mg_leave_type(self):
        return self[TYPE_FIELD]

    def _mg_day(self, value):
        """Date of a UTC datetime in the time zone of the employee (so 23:59 UTC is not shown as the next day)."""
        tz = pytz.timezone(self.tz or self.employee_id.tz or self.env.user.tz or "UTC")
        return format_date(self.env, pytz.utc.localize(value).astimezone(tz).date())

    def _mg_why_no_working_day(self):
        """One line per reason why this request has no working day (public holiday, other time off, days off)."""
        self.ensure_one()
        reasons = []
        calendar = self.resource_calendar_id or self.employee_id.resource_calendar_id
        start, stop = self.date_from, self.date_to
        if not (start and stop):
            return reasons
        # sudo: an approver may not read public holidays of other calendars; only names and dates go into the message
        holidays = self.env["resource.calendar.leaves"].sudo().search([
            ("resource_id", "=", False),
            ("date_from", "<", stop),
            ("date_to", ">", start),
            ("calendar_id", "in", [False, calendar.id] if calendar else [False]),
            ("company_id", "in", [False, self.employee_id.company_id.id or self.env.company.id]),
        ], order="date_from")
        for h in holidays:
            reasons.append(_("public holiday «%(name)s» (%(start)s – %(stop)s)",
                             name=h.name or _("no name"),
                             start=self._mg_day(h.date_from),
                             stop=self._mg_day(h.date_to)))
        resource = self.employee_id.resource_id
        if resource:
            # sudo: approved time off of the employee as calendar entries; only name and dates are shown
            own = self.env["resource.calendar.leaves"].sudo().search([
                ("resource_id", "=", resource.id),
                ("date_from", "<", stop),
                ("date_to", ">", start),
                ("holiday_id", "!=", self.id),
            ], order="date_from")
            for o in own:
                reasons.append(_("other approved time off «%(name)s» (%(start)s – %(stop)s)",
                                 name=o.name or _("no name"),
                                 start=self._mg_day(o.date_from),
                                 stop=self._mg_day(o.date_to)))
        if not reasons:
            days = []
            day = self.request_date_from or start.date()
            last = self.request_date_to or stop.date()
            while day <= last and len(days) < 7:
                days.append(format_date(self.env, day, date_format="EEEE"))
                day += timedelta(days=1)
            reasons.append(_("these days are days off in the working schedule (%(days)s)",
                             days=", ".join(dict.fromkeys(days))))
        return reasons

    def _mg_check_working_days(self):
        blocked = self._get_leaves_on_public_holiday()
        if not blocked:
            return
        lines = [_("These time off requests cannot be approved because they do not contain any working day:")]
        for leave in blocked:
            calendar = leave.resource_calendar_id or leave.employee_id.resource_calendar_id
            lines.append(_("• %(employee)s — %(type)s, from %(start)s to %(stop)s — working schedule «%(calendar)s»: %(why)s.",
                           employee=leave.employee_id.name,
                           type=leave._mg_leave_type().name or "",
                           start=format_date(self.env, leave.request_date_from or leave.date_from),
                           stop=format_date(self.env, leave.request_date_to or leave.date_to),
                           calendar=calendar.name or _("none"),
                           why="; ".join(leave._mg_why_no_working_day())))
        lines.append(_("Change the dates of the request, or refuse it."))
        raise ValidationError("\n".join(lines))

    def _action_validate(self, check_state=True):
        self._mg_check_working_days()
        return super()._action_validate(check_state=check_state)
