from odoo.exceptions import AccessError
from odoo.tests import new_test_user, tagged
from odoo.tests.common import TransactionCase


@tagged("post_install", "-at_install")
class TestConfirmQuotation(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env["res.lang"]._activate_lang("en_US")
        cls.env = cls.env(context=dict(cls.env.context, lang="en_US", tracking_disable=False))
        groups = "base.group_user,sales_team.group_sale_salesman"
        cls.una = new_test_user(cls.env, "mg431_una", groups=groups, name="Una Tran")
        cls.victor = new_test_user(cls.env, "mg431_victor", groups=groups, name="Victor Pham")
        cls.customer = cls.env["res.partner"].create({"name": "Delta Hotels", "is_company": True})
        cls.product = cls.env["product.product"].create({"name": "Setup service", "type": "service", "list_price": 1200})

    def _quotation(self, salesperson, opportunity, price=1200):
        return self.env["sale.order"].create({
            "partner_id": self.customer.id,
            "user_id": salesperson.id,
            "opportunity_id": opportunity.id,
            "order_line": [(0, 0, {"product_id": self.product.id, "product_uom_qty": 1, "price_unit": price})],
        })

    def _opportunity(self, owner):
        return self.env["crm.lead"].create({"name": "Delta Hotels - 40 rooms", "type": "opportunity",
                                            "user_id": owner.id, "partner_id": self.customer.id, "expected_revenue": 0})

    def test_confirm_own_quotation_of_colleague_opportunity(self):
        opportunity = self._opportunity(self.victor)
        order = self._quotation(self.una, opportunity)
        order.with_user(self.una).action_confirm()
        self.assertEqual(order.state, "sale")
        self.assertEqual(opportunity.expected_revenue, 1200, "the revenue of the opportunity is still updated")

    def test_colleague_opportunity_stays_private(self):
        opportunity = self._opportunity(self.victor)
        order = self._quotation(self.una, opportunity)
        order.with_user(self.una).action_confirm()
        with self.assertRaises(AccessError):
            opportunity.with_user(self.una).read(["name"])
        with self.assertRaises(AccessError):
            opportunity.with_user(self.una).write({"expected_revenue": 1})
        self.assertFalse(self.env["crm.lead"].with_user(self.una).search([("id", "=", opportunity.id)]))

    def test_own_opportunity_unchanged(self):
        opportunity = self._opportunity(self.una)
        order = self._quotation(self.una, opportunity, price=900)
        order.with_user(self.una).action_confirm()
        self.assertEqual(opportunity.expected_revenue, 900)
        # a smaller order does not lower the revenue (Odoo's own rule is kept)
        order2 = self._quotation(self.una, opportunity, price=100)
        order2.with_user(self.una).action_confirm()
        self.assertEqual(opportunity.expected_revenue, 900)

    def test_other_lead_not_changed_by_hand_made_link(self):
        """Una links her quotation by hand (RPC) to a colleague's opportunity of ANOTHER customer: confirming works,
        but that opportunity is not touched (standard Odoo crashed here; we must not write on it either)."""
        other_customer = self.env["res.partner"].create({"name": "Omega Resort", "is_company": True})
        foreign = self.env["crm.lead"].create({"name": "Omega Resort - spa", "type": "opportunity", "user_id": self.victor.id,
                                               "partner_id": other_customer.id, "expected_revenue": 10})
        order = self._quotation(self.una, self._opportunity(self.una))
        order.with_user(self.una).write({"opportunity_id": foreign.id})
        order.with_user(self.una).action_confirm()
        self.assertEqual(order.state, "sale")
        self.assertEqual(foreign.expected_revenue, 10)

    def test_lead_not_opportunity_not_changed(self):
        lead = self.env["crm.lead"].create({"name": "Delta Hotels - first call", "type": "lead", "user_id": self.victor.id,
                                            "partner_id": self.customer.id, "expected_revenue": 0})
        order = self._quotation(self.una, lead)
        order.with_user(self.una).action_confirm()
        self.assertEqual(order.state, "sale")
        self.assertEqual(lead.expected_revenue, 0)
