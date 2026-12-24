from datetime import timedelta

from odoo import fields
from odoo.exceptions import AccessError, RedirectWarning, UserError
from odoo.tests import TransactionCase, tagged


@tagged("post_install", "-at_install", "minigate_expired_quotation_guard")
class TestExpiredGuard(TransactionCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        key = "group_ids" if "group_ids" in cls.env["res.users"]._fields else "groups_id"
        Users = cls.env["res.users"].with_context(**{"no_reset_password": True, "mail_create_nosubscribe": True})
        cls.salesman = Users.create({
            "name": "Sam Seller", "login": "mg_eq_sam", "email": "sam@mycompany.example",
            key: [(6, 0, [cls.env.ref("sales_team.group_sale_salesman_all_leads").id])],
        })
        cls.manager = Users.create({
            "name": "Mia Manager", "login": "mg_eq_mia", "email": "mia@mycompany.example",
            key: [(6, 0, [cls.env.ref("sales_team.group_sale_manager").id])],
        })
        cls.portal = Users.create({
            "name": "Paul Portal", "login": "mg_eq_paul", "email": "paul@customer.example",
            key: [(6, 0, [cls.env.ref("base.group_portal").id])],
        })
        cls.customer = cls.env["res.partner"].create({"name": "Sunrise Furniture", "email": "info@sunrise.example"})
        cls.product = cls.env["product.product"].create({"name": "Oak table", "list_price": 100.0})
        cls.today = fields.Date.context_today(cls.env["sale.order"])

    def quote(self, days, user=None):
        order = self.env["sale.order"].create({
            "partner_id": self.customer.id,
            "user_id": (user or self.salesman).id,
            "order_line": [(0, 0, {"product_id": self.product.id, "product_uom_qty": 1})],
        })
        order.validity_date = self.today + timedelta(days=days)
        return order

    # ------------------------------------------------------------------ blocking
    def test_salesman_blocked_on_expired(self):
        order = self.quote(-3)
        with self.assertRaises(UserError) as err:
            order.with_user(self.salesman).action_confirm()
        self.assertNotIsInstance(err.exception, RedirectWarning)
        self.assertIn(order.name, str(err.exception))
        self.assertEqual(order.state, "draft")

    def test_not_expired_confirms(self):
        for days in (0, 5):  # valid until today included
            order = self.quote(days)
            order.with_user(self.salesman).action_confirm()
            self.assertEqual(order.state, "sale")
            self.assertFalse(order.mg_expired_on_confirm)

    def test_no_date_confirms(self):
        order = self.quote(1)
        order.validity_date = False
        order.with_user(self.salesman).action_confirm()
        self.assertEqual(order.state, "sale")

    def test_switched_off_per_company(self):
        self.env.company.mg_expired_guard = False
        order = self.quote(-3)
        order.with_user(self.salesman).action_confirm()
        self.assertEqual(order.state, "sale")

    def test_manager_gets_choice(self):
        order = self.quote(-3)
        with self.assertRaises(RedirectWarning) as err:
            order.with_user(self.manager).action_confirm()
        action = err.exception.args[1]
        self.assertEqual(action["res_model"], "mg.expired.quotation.wizard")
        self.assertEqual(action["context"]["default_order_ids"], [(6, 0, order.ids)])
        self.assertEqual(order.state, "draft")

    def test_superuser_and_portal_not_blocked(self):
        """Payment and portal flows confirm orders as superuser or as the customer: never blocked."""
        order = self.quote(-3)
        order.sudo().action_confirm()
        self.assertEqual(order.state, "sale")
        order2 = self.quote(-3)
        self.assertFalse(order2.with_user(self.portal)._mg_guard_applies())

    def test_expired_flag_on_form(self):
        self.assertTrue(self.quote(-1).mg_expired_now)
        self.assertFalse(self.quote(0).mg_expired_now)

    # ------------------------------------------------------------------ manager choices
    def wizard(self, order, **vals):
        return self.env["mg.expired.quotation.wizard"].with_user(self.manager).with_context(
            default_order_ids=[(6, 0, order.ids)]).create(vals)

    def test_extend_and_confirm(self):
        order = self.quote(-10)
        new = self.today + timedelta(days=15)
        self.wizard(order, new_validity_date=new).action_extend_confirm()
        self.assertEqual(order.state, "sale")
        self.assertEqual(order.validity_date, new)
        self.assertFalse(order.mg_expired_on_confirm)
        self.assertIn("Mia Manager", "".join(order.message_ids.mapped("body")))

    def test_extend_needs_future_date(self):
        order = self.quote(-10)
        with self.assertRaises(UserError):
            self.wizard(order, new_validity_date=self.today - timedelta(days=1)).action_extend_confirm()
        self.assertEqual(order.state, "draft")

    def test_confirm_anyway_needs_reason_and_is_logged(self):
        order = self.quote(-10)
        with self.assertRaises(UserError):
            self.wizard(order, reason="  ").action_confirm_anyway()
        self.wizard(order, reason="Deposit paid on time").action_confirm_anyway()
        self.assertEqual(order.state, "sale")
        self.assertTrue(order.mg_expired_on_confirm)
        bodies = "".join(order.message_ids.mapped("body"))
        self.assertIn("Deposit paid on time", bodies)
        self.assertIn("Mia Manager", bodies)
        self.assertEqual(self.env["sale.order"].search_count([("mg_expired_on_confirm", "=", True), ("id", "=", order.id)]), 1)

    def test_default_new_date(self):
        days = getattr(self.env.company, "quotation_validity_days", 0) or 30
        self.assertEqual(self.wizard(self.quote(-1)).new_validity_date, self.today + timedelta(days=days))

    def test_salesman_cannot_use_wizard(self):
        with self.assertRaises(AccessError):
            self.env["mg.expired.quotation.wizard"].with_user(self.salesman).create({})

    # ------------------------------------------------------------------ the date itself
    def test_salesman_cannot_move_date_of_expired(self):
        order = self.quote(-2)
        with self.assertRaises(UserError):
            order.with_user(self.salesman).write({"validity_date": self.today + timedelta(days=30)})
        order.with_user(self.manager).write({"validity_date": self.today + timedelta(days=30)})
        self.assertFalse(order.mg_expired_now)

    def test_salesman_sets_date_on_valid_quote(self):
        order = self.quote(5)
        order.with_user(self.salesman).write({"validity_date": self.today + timedelta(days=40)})
        order.with_user(self.salesman).write({"note": "ok"})  # other fields of an expired quote stay editable
        old = self.quote(-2)
        old.with_user(self.salesman).write({"client_order_ref": "PO-7"})
        self.assertEqual(old.client_order_ref, "PO-7")
