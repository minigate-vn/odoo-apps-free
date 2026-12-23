from odoo import _, api, fields, models
from odoo.exceptions import AccessError

from .recipients import LIST_MAX, external_recipients


class MailComposeMessage(models.TransientModel):
    _inherit = "mail.compose.message"

    mg_external_warning = fields.Char(compute="_compute_mg_external_warning")

    @api.depends("partner_ids", "model", "res_ids", "composition_mode", "subtype_is_log", "subtype_id")
    def _compute_mg_external_warning(self):
        user = self.env.user
        for composer in self:
            composer.mg_external_warning = False
            if (
                not user._is_internal()
                or user.mg_confirm_external_off
                or not self.env.company.mg_confirm_external
                or composer.composition_mode != "comment"
                or composer.subtype_is_log
                or not composer.model
            ):
                continue
            res_ids = composer._evaluate_res_ids()
            if len(res_ids) != 1:
                continue
            try:
                people = external_recipients(self.env, composer.model, res_ids[0], composer.partner_ids.ids)
            except AccessError:
                continue
            if not people or len(people) < max(self.env.company.mg_confirm_external_min, 1):
                continue
            names = ", ".join(
                "%s <%s>" % (p["name"], p["email"]) if p["email"] and p["email"] != p["name"] else p["name"]
                for p in people[:LIST_MAX]
            )
            if len(people) > LIST_MAX:
                names += " " + _("and %s more", len(people) - LIST_MAX)
            composer.mg_external_warning = _("This email will be sent outside your company to: %s", names)
