from odoo.tests import new_test_user
from odoo.tests.common import TransactionCase


class TwoCompaniesCase(TransactionCase):
    """Company A (Una works here) and company B with its own customer Bella, created as in real life:
    Bella was a shared contact first, then moved to company B."""

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env["res.lang"]._activate_lang("en_US")
        cls.env = cls.env(context=dict(cls.env.context, lang="en_US"))
        cls.company_a = cls.env.company
        cls.company_b = cls.env["res.company"].create({"name": "Beta Trading Co. (MG431)"})
        cls.env.user.company_ids |= cls.company_b
        cls.una = new_test_user(cls.env, "mg431_una", groups="base.group_user,analytic.group_analytic_accounting",
                                name="Una Tran", company_id=cls.company_a.id, company_ids=[(6, 0, cls.company_a.ids)])
        cls.bella = cls.env["res.partner"].create({"name": "Bella Nguyen", "email": "bella@beta-customer.example"})
        cls.shared = cls.env["res.partner"].create({"name": "Delta Hotels", "email": "buy@delta-hotels.example",
                                                    "is_company": True})

    @classmethod
    def move_bella_to_company_b(cls):
        cls.bella.with_context(allowed_company_ids=(cls.company_a | cls.company_b).ids).write({"company_id": cls.company_b.id})
