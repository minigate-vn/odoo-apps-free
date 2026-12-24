from datetime import timedelta

from odoo import _, api, fields, models
from odoo.exceptions import UserError
from odoo.tools import format_date


class MgExpiredQuotationWizard(models.TransientModel):
    _name = "mg.expired.quotation.wizard"
    _description = "Extend or approve an expired quotation"

    order_ids = fields.Many2many("sale.order", string="Quotations", readonly=True)
    new_validity_date = fields.Date(string="New expiration date", default=lambda self: self._default_new_date())
    reason = fields.Char(string="Reason to confirm anyway")

    @api.model
    def _default_new_date(self):
        days = getattr(self.env.company, "quotation_validity_days", 0) or 30
        return fields.Date.context_today(self) + timedelta(days=days)

    def _orders(self):
        orders = self.order_ids.exists()
        if not orders:
            raise UserError(_("There is no quotation to confirm."))
        return orders

    def _mg_done(self):
        """Close the window and reload the order behind it, so it shows «Sales Order» at once."""
        return {"type": "ir.actions.client", "tag": "soft_reload"}

    def action_extend_confirm(self):
        """Give the quotation a new expiration date (prices stay as they are), then confirm it."""
        self.ensure_one()
        if not self.new_validity_date or self.new_validity_date < fields.Date.context_today(self):
            raise UserError(_("Choose a new expiration date from today on."))
        orders = self._orders()
        for order in orders:
            old = order.validity_date
            order.with_context(mg_expired_ok=True).write({"validity_date": self.new_validity_date})
            order.message_post(body=_(
                "Expiration date extended from %(old)s to %(new)s by %(user)s before confirming.",
                old=format_date(self.env, old) if old else "-",
                new=format_date(self.env, self.new_validity_date),
                user=self.env.user.name,
            ))
        orders.with_context(mg_expired_ok=True).action_confirm()
        return self._mg_done()

    def action_confirm_anyway(self):
        """Confirm with the old expiration date; who and why is written in the chatter."""
        self.ensure_one()
        if not (self.reason or "").strip():
            raise UserError(_("Write the reason to confirm an expired quotation."))
        orders = self._orders()
        for order in orders:
            order.message_post(body=_(
                "Confirmed after expiry (valid until %(date)s) by %(user)s. Reason: %(reason)s",
                date=format_date(self.env, order.validity_date),
                user=self.env.user.name,
                reason=self.reason.strip(),
            ))
        orders.write({"mg_expired_on_confirm": True})
        orders.with_context(mg_expired_ok=True).action_confirm()
        return self._mg_done()
