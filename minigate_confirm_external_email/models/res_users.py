from odoo import api, fields, models

from .recipients import LIST_MAX, external_recipients


class ResUsers(models.Model):
    _inherit = "res.users"

    mg_confirm_external_off = fields.Boolean(
        string="Do not ask me before emailing outside people",
        help="Switches off, for you only, the question shown before a message is emailed to people outside the company.",
    )

    @property
    def SELF_READABLE_FIELDS(self):
        return super().SELF_READABLE_FIELDS + ["mg_confirm_external_off"]

    @property
    def SELF_WRITEABLE_FIELDS(self):
        return super().SELF_WRITEABLE_FIELDS + ["mg_confirm_external_off"]

    @api.model
    def mg_confirm_external_check(self, model, res_id, partner_ids=None, emails=None):
        """Called by the browser just before «Send» under a document.

        Returns {'ask': bool, 'recipients': [{'name', 'email'}] (at most LIST_MAX), 'total': int}. Stores nothing."""
        user = self.env.user
        company = self.env.company
        if not user._is_internal() or user.mg_confirm_external_off or not company.mg_confirm_external:
            return {"ask": False, "recipients": [], "total": 0}
        people = external_recipients(self.env, model, res_id, partner_ids or [], emails or [])
        ask = bool(people) and len(people) >= max(company.mg_confirm_external_min, 1)
        return {"ask": ask, "recipients": people[:LIST_MAX], "total": len(people)}
