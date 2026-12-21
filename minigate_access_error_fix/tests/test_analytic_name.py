from odoo.exceptions import AccessError
from odoo.tests import tagged

from .common import TwoCompaniesCase


@tagged("post_install", "-at_install")
class TestAnalyticName(TwoCompaniesCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        plan = cls.env["account.analytic.plan"].create({"name": "Projects (MG431)"})
        cls.hidden_account = cls.env["account.analytic.account"].create(
            {"name": "Website rebuild", "code": "WEB", "plan_id": plan.id, "partner_id": cls.bella.id, "company_id": False})
        cls.open_account = cls.env["account.analytic.account"].create(
            {"name": "Hotel app", "plan_id": plan.id, "partner_id": cls.shared.id, "company_id": False})
        cls.move_bella_to_company_b()

    def test_name_without_hidden_customer(self):
        name = self.hidden_account.with_user(self.una).read(["display_name"])[0]["display_name"]
        self.assertEqual(name, "[WEB] Website rebuild")
        self.assertNotIn("Bella", name)

    def test_hidden_contact_of_visible_company(self):
        """the contact person is hidden (company B) but the parent company is shared: name without customer, no error"""
        parent = self.env["res.partner"].create({"name": "Sigma Group", "is_company": True})
        person = self.env["res.partner"].create({"name": "Sam Le", "parent_id": parent.id})
        account = self.env["account.analytic.account"].create(
            {"name": "Mobile app", "plan_id": self.hidden_account.plan_id.id, "partner_id": person.id, "company_id": False})
        person.with_context(allowed_company_ids=(self.company_a | self.company_b).ids).write({"company_id": self.company_b.id})
        self.assertEqual(account.with_user(self.una).read(["display_name"])[0]["display_name"], "Mobile app")

    def test_customer_still_hidden(self):
        with self.assertRaises(AccessError):
            self.bella.with_user(self.una).read(["name"])

    def test_visible_customer_still_in_name(self):
        self.assertEqual(self.open_account.with_user(self.una).display_name, "Hotel app - Delta Hotels")

    def test_admin_sees_full_name(self):
        account = self.hidden_account.with_context(allowed_company_ids=(self.company_a | self.company_b).ids)
        self.assertEqual(account.display_name, "[WEB] Website rebuild - Bella Nguyen")

    def test_name_not_shared_between_users(self):
        """the admin reads first in the same transaction: the cached name must not leak to Una"""
        full = self.hidden_account.with_context(allowed_company_ids=(self.company_a | self.company_b).ids).display_name
        self.assertIn("Bella", full)
        self.assertNotIn("Bella", self.hidden_account.with_user(self.una).display_name)

    def test_search_and_several_accounts(self):
        accounts = (self.hidden_account | self.open_account).with_user(self.una)
        names = sorted(r["display_name"] for r in accounts.read(["display_name"]))
        self.assertEqual(names, ["Hotel app - Delta Hotels", "[WEB] Website rebuild"])
        # search box (name_search): works on every version (Odoo 20 failed before). Odoo itself prepares the names of
        # a search list with system rights, so the module does not change what is shown there.
        found = self.env["account.analytic.account"].with_user(self.una).name_search("Website")
        self.assertIn(self.hidden_account.id, [x[0] for x in found])
