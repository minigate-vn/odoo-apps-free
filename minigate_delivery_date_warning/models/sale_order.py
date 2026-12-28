from datetime import datetime, time, timedelta

import pytz

from odoo import _, api, fields, models
from odoo.tools import format_date

LOOK = 40  # days searched for a working day


class SaleOrder(models.Model):
    _inherit = "sale.order"

    mg_delivery_offday = fields.Boolean(string="Delivery on a day off", compute="_compute_mg_delivery_offday")
    mg_delivery_next_day = fields.Date(string="Next working day", compute="_compute_mg_delivery_offday")
    mg_delivery_warning_text = fields.Char(string="Delivery warning", compute="_compute_mg_delivery_offday")

    def _mg_tz(self):
        return pytz.timezone(self.env.user.tz or self.env.context.get("tz") or "UTC")

    def _mg_local(self, value):
        """Delivery date (stored in UTC) as a date-time of the user's time zone."""
        return pytz.utc.localize(value).astimezone(self._mg_tz())

    @api.depends("commitment_date", "company_id", "state")
    @api.depends_context("tz", "uid", "lang")
    def _compute_mg_delivery_offday(self):
        for order in self:
            order.mg_delivery_offday = False
            order.mg_delivery_next_day = False
            order.mg_delivery_warning_text = False
            company = order.company_id or self.env.company
            calendar = company.resource_calendar_id
            if not order.commitment_date or order.state == "cancel" or not company.mg_delivery_warning or not calendar:
                continue
            day = order._mg_local(order.commitment_date).date()
            # same helper in Odoo 17–20: {"YYYY-MM-DD": True when nobody works that day (week-end, public holiday)}
            unusual = calendar.sudo()._get_unusual_days(  # read the company working hours, whoever the salesperson is
                datetime.combine(day, time.min), datetime.combine(day + timedelta(days=LOOK), time.max))
            if not unusual.get(fields.Date.to_string(day)):
                continue
            nxt = next((day + timedelta(days=i) for i in range(1, LOOK + 1)
                        if not unusual.get(fields.Date.to_string(day + timedelta(days=i)))), False)
            order.mg_delivery_offday = True
            order.mg_delivery_next_day = nxt
            fmt = "EEEE d MMM"
            text = _("The delivery date, %(day)s, is not a working day (week-end or public holiday).",
                     day=format_date(self.env, day, lang_code=self.env.lang, date_format=fmt))
            if nxt:
                text += " " + _("Next working day: %(day)s.", day=format_date(self.env, nxt, lang_code=self.env.lang, date_format=fmt))
            order.mg_delivery_warning_text = text

    def action_mg_delivery_next_day(self):
        """Move the delivery date to the next working day, same hour. Only when the user clicks."""
        for order in self.filtered(lambda o: o.mg_delivery_offday and o.mg_delivery_next_day):
            local = order._mg_local(order.commitment_date)
            new_local = order._mg_tz().localize(datetime.combine(order.mg_delivery_next_day, local.time()))
            order.commitment_date = new_local.astimezone(pytz.utc).replace(tzinfo=None)
        return True
