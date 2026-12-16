from markupsafe import Markup

from odoo.exceptions import AccessError, ValidationError
from odoo.tests import TransactionCase, new_test_user, tagged


@tagged("post_install", "-at_install")
class TestLeaveTypeDescription(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env["res.lang"]._activate_lang("en_US")  # the test database may be made with Vietnamese only
        cls.env = cls.env(context=dict(cls.env.context, lang="en_US"))
        cls.company = cls.env.company
        cls.calendar = cls.env["resource.calendar"].create({"name": "MG Office 5 days"})
        employee_groups = "base.group_user,hr_holidays.group_hr_holidays_employee"
        cls.user = new_test_user(cls.env, login="mg_emp", groups=employee_groups, name="Mai Employee", lang="en_US")
        cls.manager = new_test_user(cls.env, login="mg_hr", name="Hung HR",
                                    groups="base.group_user,hr_holidays.group_hr_holidays_manager")
        cls.employee = cls.env["hr.employee"].create({
            "name": "Mai Employee", "user_id": cls.user.id, "resource_calendar_id": cls.calendar.id, "tz": "UTC",
        })
        cls.Type = cls.env["hr.work.entry.type"]
        cls.type_field = "work_entry_type_id"
        vals = {
            "name": "MG Wedding Leave",
            "leave_validation_type": "hr",
            "mg_description": Markup("<p>Bring the <b>wedding invitation</b>. Ask 7 days before.</p>"),
        }
        vals["requires_allocation"] = False
        vals.update(code="MGWED", count_as="absence", time_off_selectable=True)
        cls.leave_type = cls.Type.create(vals)
        plain = dict(vals, name="MG Plain Leave", mg_description=False)
        if "code" in plain:
            plain["code"] = "MGPLAIN"
        cls.Type.create(plain)

    def _leave(self, day_from, day_to):
        """A request made by the employee herself (an HR user would get it approved at once in Odoo 20)."""
        return self.env["hr.leave"].with_user(self.user).create({
            "name": "MG test",
            "employee_id": self.employee.id,
            self.type_field: self.leave_type.id,
            "request_date_from": day_from,
            "request_date_to": day_to,
        })

    # --------------------------------------------------------------------------------- description
    def test_description_on_type_and_vietnamese(self):
        self.assertIn("wedding invitation", self.leave_type.mg_description)
        self.env["res.lang"]._activate_lang("vi_VN")
        self.env["res.lang"]._activate_lang("vi_VN")
        # translated sentence by sentence, like any other text of Odoo (Settings › Translations or the language button)
        self.leave_type.update_field_translations("mg_description", {"vi_VN": {
            "Bring the <b>wedding invitation</b>. Ask 7 days before.": "Mang <b>thiệp cưới</b>. Xin trước 7 ngày.",
        }})
        self.leave_type.invalidate_recordset()
        self.assertIn("thiệp cưới", self.leave_type.with_context(lang="vi_VN").mg_description)
        self.assertIn("wedding invitation", self.leave_type.with_context(lang="en_US").mg_description)

    def test_description_shown_on_request(self):
        leave = self._leave("2026-03-03", "2026-03-03")
        self.assertIn("wedding invitation", leave.mg_type_description)
        arch = self.env["hr.leave"].get_view(self.env.ref("hr_holidays.hr_leave_view_form").id, "form")["arch"]
        self.assertIn("o_mg_leave_type_description", arch)
        self.assertIn('name="mg_type_description"', arch)

    def test_employee_can_read_description(self):
        leave = self._leave("2026-03-04", "2026-03-04")
        self.assertIn("wedding invitation", leave.mg_type_description)

    # --------------------------------------------------------------------------------- Time Off Rules page
    def test_rules_page_for_employee(self):
        action = self.env["minigate.leave.guide"].with_user(self.user).action_open()
        guide = self.env["minigate.leave.guide"].with_user(self.user).browse(action["res_id"])
        self.assertFalse(guide.can_edit)
        self.assertEqual(guide.display_name, "Time Off Rules")
        self.assertIn("MG Wedding Leave", guide.types_html)
        self.assertIn("wedding invitation", guide.types_html)
        # a type without a description is not listed
        self.assertNotIn(">MG Plain Leave<", guide.types_html)
        with self.assertRaises(AccessError):
            guide.write({"instructions": "<p>hacked</p>"})

    def test_rules_page_manager_edits_instructions(self):
        Guide = self.env["minigate.leave.guide"].with_user(self.manager)
        guide = Guide.browse(Guide.action_open()["res_id"])
        self.assertTrue(guide.can_edit)
        guide.write({"instructions": "<p>Ask your manager first.</p>"})
        self.assertIn("Ask your manager first", self.company.mg_leave_guide)
        again = Guide.browse(guide.action_save()["res_id"])
        self.assertIn("Ask your manager first", again.instructions)

    def test_rules_page_menu(self):
        menu = self.env.ref("minigate_leave_type_description.menu_leave_guide")
        self.assertEqual(menu.parent_id, self.env.ref("hr_holidays.menu_hr_holidays_my_leaves"))
        res = self.env.ref("minigate_leave_type_description.action_leave_guide").with_user(self.user).run()
        self.assertEqual(res["res_model"], "minigate.leave.guide")

    # --------------------------------------------------------------------------------- clear approval error
    def test_why_the_app_is_needed_public_holiday(self):
        self.env["resource.calendar.leaves"].create({
            "name": "MG Founding Day", "calendar_id": False, "company_id": self.company.id,
            "date_from": "2026-03-02 00:00:00", "date_to": "2026-03-02 23:59:59",
        })
        leave = self._leave("2026-03-02", "2026-03-02")
        self.assertFalse(leave.number_of_days)
        with self.assertRaises(ValidationError) as err:
            leave.sudo().with_context(lang="en_US").action_approve()
        msg = str(err.exception)
        for part in ("Mai Employee", "MG Wedding Leave", "MG Office 5 days", "MG Founding Day", "03/02/2026"):
            self.assertIn(part, msg)
        self.assertNotIn("not supposed to work", msg)
        # the same message in Vietnamese
        self.env["res.lang"]._activate_lang("vi_VN")
        self.env["ir.module.module"]._load_module_terms(["minigate_leave_type_description"], ["vi_VN"], overwrite=True)
        with self.assertRaises(ValidationError) as err:
            leave.sudo().with_context(lang="vi_VN").action_approve()
        self.assertIn("trùng ngày lễ «MG Founding Day»", str(err.exception))
        self.assertIn("lịch làm việc «MG Office 5 days»", str(err.exception))

    def test_weekend_says_days_off(self):
        leave = self._leave("2026-03-07", "2026-03-08")  # Saturday, Sunday
        self.assertFalse(leave.number_of_days)
        with self.assertRaises(ValidationError) as err:
            leave.sudo().with_context(lang="en_US").action_approve()
        msg = str(err.exception)
        self.assertIn("days off in the working schedule", msg)
        self.assertIn("Saturday", msg)

    def test_normal_request_still_approved(self):
        leave = self._leave("2026-03-10", "2026-03-11")
        self.assertEqual(leave.number_of_days, 2)
        leave.sudo().with_context(lang="en_US").action_approve()
        self.assertEqual(leave.state, "validate")

    def test_vietnamese_terms(self):
        self.env["res.lang"]._activate_lang("vi_VN")
        self.env["ir.module.module"]._load_module_terms(["minigate_leave_type_description"], ["vi_VN"], overwrite=True)
        menu = self.env.ref("minigate_leave_type_description.menu_leave_guide").with_context(lang="vi_VN")
        self.assertEqual(menu.name, "Quy định nghỉ")
        guide = self.env.ref("minigate_leave_type_description.menu_guide").with_context(lang="vi_VN")
        self.assertEqual(guide.name, "Hướng dẫn")
