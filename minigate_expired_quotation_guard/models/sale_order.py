from odoo import _, api, fields, models
from odoo.tools import format_date
from odoo.exceptions import RedirectWarning, UserError

MANAGER = "sales_team.group_sale_manager"


class SaleOrder(models.Model):
    _inherit = "sale.order"

    mg_expired_on_confirm = fields.Boolean(
        string="Confirmed after expiry",
        copy=False,
        readonly=True,
        help="A sales manager confirmed this quotation after its expiration date. The reason is in the chatter.",
    )
    mg_expired_now = fields.Boolean(string="Expired (guard)", compute="_compute_mg_expired_now")

    @api.depends("state", "validity_date")
    def _compute_mg_expired_now(self):
        for order in self:
            order.mg_expired_now = order._mg_is_expired()

    def _mg_is_expired(self):
        self.ensure_one()
        return bool(
            self.state in ("draft", "sent")
            and self.validity_date
            and self.validity_date < fields.Date.context_today(self)
        )

    def _mg_guard_applies(self):
        """Only people working inside Odoo are stopped. Payments, the customer portal and code running as
        superuser (scheduled actions, other modules) are never blocked: an order already paid must still be confirmed."""
        if self.env.su or self.env.context.get("mg_expired_ok"):
            return False
        return self.env.user._is_internal()

    def _mg_expired_to_stop(self):
        if not self._mg_guard_applies():
            return self.browse()
        return self.filtered(lambda o: o.company_id.mg_expired_guard and o._mg_is_expired())

    def action_confirm(self):
        expired = self._mg_expired_to_stop()
        if expired:
            lines = "\n".join(
                "• %s: %s" % (o.name, _("valid until %s", format_date(self.env, o.validity_date))) for o in expired
            )
            if not self.env.user.has_group(MANAGER):
                raise UserError(_(
                    "This quotation has expired, so it cannot be confirmed:\n%(lines)s\n\n"
                    "Prices or stock may have changed since. Ask a sales manager to extend the expiration date "
                    "or to approve the order.",
                    lines=lines,
                ))
            action = self.env["ir.actions.actions"]._for_xml_id(
                "minigate_expired_quotation_guard.action_mg_expired_quotation_wizard")
            action["context"] = {"default_order_ids": [(6, 0, expired.ids)]}
            raise RedirectWarning(
                _("This quotation has expired:\n%(lines)s\n\nExtend the expiration date or confirm anyway with a reason.",
                  lines=lines),
                action,
                _("Extend or approve"),
            )
        return super().action_confirm()

    def write(self, vals):
        if "validity_date" in vals and self._mg_guard_applies() and not self.env.user.has_group(MANAGER):
            if self.filtered(lambda o: o.company_id.mg_expired_guard and o._mg_is_expired()):
                raise UserError(_(
                    "Only a sales manager can change the expiration date of a quotation that has already expired."))
        return super().write(vals)
