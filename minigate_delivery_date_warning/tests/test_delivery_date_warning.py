from datetime import datetime

import pytz

from odoo.tests import tagged
from odoo.tests.common import TransactionCase

TZ = pytz.timezone("Asia/Ho_Chi_Minh")


def utc(y, m, d, h=10):
    """Local time in Ho Chi Minh City, stored in UTC like Odoo does."""
    return TZ.localize(datetime(y, m, d, h)).astimezone(pytz.utc).replace(tzinfo=None)


@tagged("post_install", "-at_install")
class TestDeliveryDateWarning(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env.user.tz = "Asia/Ho_Chi_Minh"
        cls.company = cls.env.company
        cls.company.mg_delivery_warning = True
        cls.calendar = cls.company.resource_calendar_id
        cls.env["resource.calendar.leaves"].create({
            "name": "Christmas Day", "calendar_id": cls.calendar.id,
            "date_from": utc(2026, 12, 25, 0), "date_to": datetime(2026, 12, 25, 23, 59, 59)})  # whole day, local and UTC
        cls.partner = cls.env["res.partner"].create({"name": "Sunrise Furniture"})
        cls.order = cls.env["sale.order"].create({"partner_id": cls.partner.id})

    def test_weekday_no_warning(self):
        self.order.commitment_date = utc(2026, 12, 22)  # Tuesday
        self.assertFalse(self.order.mg_delivery_offday)
        self.assertFalse(self.order.mg_delivery_warning_text)

    def test_sunday_warns_and_suggests_monday(self):
        self.order.commitment_date = utc(2026, 12, 20)  # Sunday
        self.assertTrue(self.order.mg_delivery_offday)
        self.assertEqual(str(self.order.mg_delivery_next_day), "2026-12-21")
        # words depend on the language of the test database: check both days are named, with their date
        from odoo.tools import format_date
        text = self.order.mg_delivery_warning_text
        self.assertIn(format_date(self.env, self.order.mg_delivery_next_day, date_format="EEEE d MMM"), text)
        self.assertIn(format_date(self.env, self.order.mg_delivery_next_day.replace(day=20), date_format="EEEE d MMM"), text)

    def test_public_holiday_and_weekend_after(self):
        self.order.commitment_date = utc(2026, 12, 25)  # Friday, public holiday → Monday 28
        self.assertTrue(self.order.mg_delivery_offday)
        self.assertEqual(str(self.order.mg_delivery_next_day), "2026-12-28")

    def test_local_day_not_utc_day(self):
        # Monday 21/12 at 06:00 in Ho Chi Minh City is still Sunday 20/12 in UTC: a working day locally
        self.order.commitment_date = utc(2026, 12, 21, 6)
        self.assertEqual(self.order.commitment_date.day, 20)
        self.assertFalse(self.order.mg_delivery_offday)

    def test_no_date_no_warning(self):
        self.order.commitment_date = False
        self.assertFalse(self.order.mg_delivery_offday)

    def test_switched_off(self):
        self.company.mg_delivery_warning = False
        self.order.commitment_date = utc(2026, 12, 20)
        self.order.invalidate_recordset()
        self.assertFalse(self.order.mg_delivery_offday)

    def test_nothing_changed_by_itself(self):
        self.order.commitment_date = utc(2026, 12, 20)
        self.order.action_confirm()
        self.assertEqual(self.order.commitment_date, utc(2026, 12, 20))
        self.assertEqual(self.order.state, "sale")

    def test_button_moves_same_hour(self):
        self.order.commitment_date = utc(2026, 12, 19, 15)  # Saturday 15:00
        self.order.action_mg_delivery_next_day()
        self.assertEqual(self.order.commitment_date, utc(2026, 12, 21, 15))
        self.assertFalse(self.order.mg_delivery_offday)

    def test_button_does_nothing_on_working_day(self):
        self.order.commitment_date = utc(2026, 12, 22, 9)
        self.order.action_mg_delivery_next_day()
        self.assertEqual(self.order.commitment_date, utc(2026, 12, 22, 9))

    def test_salesperson_sees_warning(self):
        gf = "group_ids" if "group_ids" in self.env["res.users"]._fields else "groups_id"
        user = self.env["res.users"].create({
            "name": "Sam Seller", "login": "mg_sam706", "tz": "Asia/Ho_Chi_Minh",
            gf: [(6, 0, [self.env.ref("sales_team.group_sale_salesman").id])]})
        self.order.write({"commitment_date": utc(2026, 12, 20), "user_id": user.id})  # salesperson's own order
        order = self.order.with_user(user)
        self.assertTrue(order.mg_delivery_offday)

    def test_settings(self):
        settings = self.env["res.config.settings"].create({})
        self.assertTrue(settings.mg_delivery_warning)
        self.assertEqual(settings.mg_delivery_calendar_id, self.calendar)

    def test_public_holidays_link(self):
        settings = self.env["res.config.settings"].create({})
        action = settings.mg_delivery_public_holidays()
        self.assertEqual(action["res_model"], "resource.calendar.leaves")
        self.assertIn(("calendar_id", "in", [self.calendar.id, False]), action["domain"])
