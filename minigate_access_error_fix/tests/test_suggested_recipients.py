# Odoo 19-20 only: Odoo 17 and 18 do not read the people of the last email when the chatter opens.
from odoo.exceptions import AccessError
from odoo.tests import tagged

from .common import TwoCompaniesCase


@tagged("post_install", "-at_install")
class TestSuggestedRecipients(TwoCompaniesCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.move_bella_to_company_b()
        cls.contact = cls.env["res.partner"].create({"name": "Alpha Event Booking", "email": "booking@alpha-event.example",
                                                     "company_id": cls.company_a.id})
        cls.contact.message_post(body="Hello, please send me the new price list.", author_id=cls.bella.id,
                                 email_from="Bella Nguyen <bella@beta-customer.example>",
                                 message_type="email", subtype_xmlid="mail.mt_comment")

    def _suggested(self, record, **kw):
        return record.with_user(self.una)._message_get_suggested_recipients(reply_discussion=True, **kw)

    def test_chatter_opens(self):
        suggested = self._suggested(self.contact)
        self.assertNotIn("Bella Nguyen", [r.get("name") for r in suggested])
        self.assertNotIn(self.bella.id, [r.get("partner_id") for r in suggested])
        self.assertNotIn("bella@beta-customer.example", [r.get("email") for r in suggested])

    def test_no_contact_created(self):
        """the hidden customer copied a new address: Odoo would create a contact for it as Una; with the fix the
        suggestions are prepared with system rights, so no contact may be created"""
        self.contact.message_post(body="Adding my colleague.", author_id=self.bella.id,
                                  email_from="Bella Nguyen <bella@beta-customer.example>",
                                  partner_ids=[], message_type="email", subtype_xmlid="mail.mt_comment",
                                  **{"incoming_email_cc": "New Person <new.person@unknown-domain.example>"})
        before = self.env["res.partner"].with_context(active_test=False).search_count([])
        self._suggested(self.contact, no_create=False)
        self.assertEqual(self.env["res.partner"].with_context(active_test=False).search_count([]), before)

    def test_record_customer_hidden(self):
        """the customer OF THE RECORD is hidden (analytic account of Bella): its chatter opens too"""
        bianca = self.env["res.partner"].create({"name": "Bianca Do", "email": "bianca@beta-customer.example"})
        plan = self.env["account.analytic.plan"].create({"name": "Projects (MG431 chatter)"})
        account = self.env["account.analytic.account"].create({"name": "Website rebuild", "plan_id": plan.id,
                                                                "partner_id": bianca.id, "company_id": False})
        bianca.with_context(allowed_company_ids=(self.company_a | self.company_b).ids).write({"company_id": self.company_b.id})
        suggested = account.with_user(self.una)._message_get_suggested_recipients(reply_discussion=True)
        self.assertNotIn(bianca.id, [r.get("partner_id") for r in suggested])
        self.assertNotIn("bianca@beta-customer.example", [r.get("email") for r in suggested])

    def test_customer_still_hidden(self):
        with self.assertRaises(AccessError):
            self.bella.with_user(self.una).read(["name"])

    def test_visible_author_still_suggested(self):
        self.contact.message_post(body="I can come on Monday.", author_id=self.shared.id,
                                  email_from="Delta Hotels <buy@delta-hotels.example>",
                                  message_type="email", subtype_xmlid="mail.mt_comment")
        self.assertIn(self.shared.id, [r.get("partner_id") for r in self._suggested(self.contact)])

    def test_old_hidden_message_does_not_change_normal_case(self):
        """only the LAST discussion message counts (like Odoo): an old reply of Bella does not switch on the fix"""
        self.contact.message_post(body="I can come on Monday.", author_id=self.shared.id,
                                  email_from="Delta Hotels <buy@delta-hotels.example>",
                                  message_type="email", subtype_xmlid="mail.mt_comment")
        self.assertFalse(self.contact.with_user(self.una)._mg_hidden_partners(True, None))

    def test_normal_case_untouched(self):
        """no hidden contact in the emails → Odoo's own result, nothing changed"""
        other = self.env["res.partner"].create({"name": "Gamma Shop", "company_id": self.company_a.id})
        other.message_post(body="Thanks!", author_id=self.shared.id, email_from="buy@delta-hotels.example",
                           message_type="email", subtype_xmlid="mail.mt_comment")
        self.assertFalse(other.with_user(self.una)._mg_hidden_partners(True, None))
        self.assertIn(self.shared.id, [r.get("partner_id") for r in self._suggested(other)])
