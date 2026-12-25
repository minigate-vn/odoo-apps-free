from datetime import datetime, time, timedelta

from odoo import fields

LOOK = 40  # days searched for a working day; nothing found → the date is left as it is


def shift_to_working_day(env, day, backwards=False):
    """Next working day from `day` (or previous one when `backwards`), using the working hours of the
    current company: days without working hours and public holidays of that calendar are skipped.
    Returns `day` untouched when the feature is off, the company has no working hours or no working day is found."""
    if not day:
        return day
    company = env.company
    calendar = company.resource_calendar_id
    if not company.mg_activity_working_day or not calendar:
        return day
    day = fields.Date.to_date(day)
    start, end = (day - timedelta(days=LOOK), day) if backwards else (day, day + timedelta(days=LOOK))
    # same helper in Odoo 17–20: {"YYYY-MM-DD": True when nobody works that day (week-end, public holiday)}
    unusual = calendar.sudo()._get_unusual_days(datetime.combine(start, time.min), datetime.combine(end, time.max))
    step = timedelta(days=-1 if backwards else 1)
    current = day
    for _i in range(LOOK + 1):
        if not unusual.get(fields.Date.to_string(current)):
            return current
        current += step
    return day
