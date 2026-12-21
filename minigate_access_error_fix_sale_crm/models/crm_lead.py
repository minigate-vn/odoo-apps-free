from odoo import models

from odoo.addons.minigate_access_error_fix.models.access import allowed


class CrmLead(models.Model):
    _inherit = "crm.lead"

    # Odoo 18+ raises the expected revenue of the opportunity when its quotation is confirmed, as the person who
    # confirms. When the opportunity belongs to a colleague (rule "Personal Leads"), confirming the person's OWN
    # quotation failed with an access error.
    # Fix: the opportunities the person may change are updated as before. For the others, the revenue is updated with
    # system rights ONLY when it is really the quotation's opportunity: an opportunity (not a lead) of the same
    # customer and of the order's company. Otherwise the revenue is left as it is (the order is still confirmed).
    # The person still cannot open, read or change the colleague's opportunity anywhere else.
    def _update_revenues_from_so(self, order):
        own = allowed(self, "write")
        # sudo: only the revenue update of the order's own opportunity (same customer + company), see comment above
        customer = order.sudo().partner_id.commercial_partner_id
        # sudo: only the revenue update of the order's own opportunity (same customer + company), see comment above
        others = (self - own).sudo().filtered(
            lambda lead: lead.type == "opportunity"
            and lead.partner_id.commercial_partner_id == customer
            and (not lead.company_id or lead.company_id == order.company_id)
        )
        res = super(CrmLead, own)._update_revenues_from_so(order)
        if others:
            super(CrmLead, others)._update_revenues_from_so(order)
        return res
