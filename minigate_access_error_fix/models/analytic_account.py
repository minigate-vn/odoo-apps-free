from odoo import api, models

from .access import readable


class AccountAnalyticAccount(models.Model):
    _inherit = "account.analytic.account"

    # Odoo adds " - <customer>" to the name of an analytic account. When the person may not see that customer
    # (other company, or a rule on contacts), reading the name failed with an access error and took down every
    # screen that shows the account: expenses, invoices, the analytic distribution widget...
    # Fix: for these accounts only, show the name without the customer. Nobody gets more rights.
    @api.depends("code", "partner_id")
    @api.depends_context("uid", "allowed_company_ids")
    def _compute_display_name(self):
        # sudo: only to know which contact is linked; its name is shown only if the user may read it
        contacts = self.sudo().partner_id
        contacts |= contacts.commercial_partner_id
        visible = set(readable(contacts.with_env(self.env)).ids)
        hidden = self.browse()
        for account in self:
            # sudo: only to know which contact is linked; its name is shown only if the user may read it
            contact = account.sudo().partner_id
            if contact and not {contact.id, contact.commercial_partner_id.id} <= visible:
                hidden |= account
        super(AccountAnalyticAccount, self - hidden)._compute_display_name()
        for account in hidden:
            account.display_name = f"[{account.code}] {account.name}" if account.code else account.name
