from datetime import date, datetime

from freezegun import freeze_time

from odoo.tests import TransactionCase, tagged

FRI, SAT, SUN, MON, TUE = date(2026, 12, 18), date(2026, 12, 19), date(2026, 12, 20), date(2026, 12, 21), date(2026, 12, 22)


@tagged("post_install", "-at_install", "minigate_activity_working_day")
class TestWorkingDay(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.company = cls.env.company
        # a new calendar gets the default Monday–Friday working hours in every Odoo version
        cls.calendar = cls.env["resource.calendar"].create({"name": "Mon-Fri"})
        cls.company.resource_calendar_id = cls.calendar
        cls.company.mg_activity_working_day = True
        cls.partner = cls.env["res.partner"].create({"name": "Sunrise Furniture"})
        cls.model_id = cls.env["ir.model"]._get_id("res.partner")

    def atype(self, days, **vals):
        return self.env["mail.activity.type"].create(dict({"name": "Call back %s" % days, "delay_count": days, "delay_unit": "days"}, **vals))

    def proposed(self, atype):
        """The deadline Odoo proposes when this activity type is chosen."""
        return atype._get_date_deadline()

    def holiday(self, day, calendar=None):
        self.env["resource.calendar.leaves"].create({
            "name": "Public holiday", "calendar_id": calendar.id if calendar else False,
            "date_from": datetime.combine(day, datetime.min.time()), "date_to": datetime.combine(day, datetime.max.time().replace(microsecond=0)),
        })

    @freeze_time("2026-12-18 09:00:00")
    def test_friday_plus_one_goes_to_monday(self):
        self.assertEqual(self.proposed(self.atype(1)), MON)

    @freeze_time("2026-12-18 09:00:00")
    def test_working_day_unchanged(self):
        self.assertEqual(self.proposed(self.atype(3)), MON)   # Friday + 3 = Monday already
        self.assertEqual(self.proposed(self.atype(4)), TUE)

    @freeze_time("2026-12-18 09:00:00")
    def test_public_holiday_skipped(self):
        self.holiday(MON)
        self.assertEqual(self.proposed(self.atype(1)), TUE)

    @freeze_time("2026-12-18 09:00:00")
    def test_holiday_of_other_calendar_ignored(self):
        other = self.env["resource.calendar"].create({"name": "Other"})
        self.holiday(MON, calendar=other)
        self.assertEqual(self.proposed(self.atype(1)), MON)

    @freeze_time("2026-12-19 09:00:00")
    def test_due_today_stays_today(self):
        self.assertEqual(self.proposed(self.atype(0)), SAT)

    @freeze_time("2026-12-18 09:00:00")
    def test_switched_off(self):
        self.company.mg_activity_working_day = False
        self.assertEqual(self.proposed(self.atype(1)), SAT)

    @freeze_time("2026-12-18 09:00:00")
    def test_no_working_hours(self):
        self.company.resource_calendar_id = False
        self.assertEqual(self.proposed(self.atype(1)), SAT)

    @freeze_time("2026-12-18 09:00:00")
    def test_weeks_unit(self):
        # Friday + 1 week = Friday: working day
        self.assertEqual(self.proposed(self.atype(1, delay_unit="weeks")), date(2026, 12, 25))

    @freeze_time("2026-12-18 09:00:00")
    def test_date_typed_by_people_unchanged(self):
        act = self.partner.activity_schedule("mail.mail_activity_data_todo", date_deadline=SUN, summary="Typed by hand")
        self.assertEqual(act.date_deadline, SUN)

    @freeze_time("2026-12-18 09:00:00")
    def test_automation_rule_schedule_activity(self):
        action = self.env["ir.actions.server"].create({
            "name": "Follow up tomorrow", "model_id": self.model_id, "state": "next_activity",
            "activity_type_id": self.env.ref("mail.mail_activity_data_todo").id, "activity_summary": "Follow up",
            "activity_date_deadline_range": 1, "activity_date_deadline_range_type": "days",
            "activity_user_type": "specific", "activity_user_id": self.env.user.id,
        })
        action.with_context(active_model="res.partner", active_id=self.partner.id, active_ids=self.partner.ids).run()
        act = self.partner.activity_ids.filtered(lambda a: a.summary == "Follow up")
        self.assertEqual(act.date_deadline, MON)

    @freeze_time("2026-12-18 09:00:00")
    def test_plan(self):
        atype = self.atype(0)
        plan = self.env["mail.activity.plan"].create({"name": "Onboarding", "res_model": "res.partner"})
        after = self.env["mail.activity.plan.template"].create({
            "plan_id": plan.id, "activity_type_id": atype.id, "summary": "After",
            "delay_count": 1, "delay_unit": "days", "delay_from": "after_plan_date", "responsible_type": "on_demand"})
        before = self.env["mail.activity.plan.template"].create({
            "plan_id": plan.id, "activity_type_id": atype.id, "summary": "Before",
            "delay_count": 2, "delay_unit": "days", "delay_from": "before_plan_date", "responsible_type": "on_demand"})
        self.assertEqual(after._get_date_deadline(FRI), MON)       # Saturday → Monday
        self.assertEqual(before._get_date_deadline(MON), FRI)      # Saturday → back to Friday

    def test_public_holidays_link(self):
        settings = self.env["res.config.settings"].create({})
        action = settings.mg_action_public_holidays()
        self.assertEqual(action["res_model"], "resource.calendar.leaves")
        self.assertIn(("calendar_id", "in", [self.calendar.id, False]), action["domain"])
        self.assertEqual(action["context"]["default_calendar_id"], self.calendar.id)
