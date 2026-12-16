from markupsafe import Markup, escape

from odoo import _, api, fields, models
from odoo.exceptions import AccessError


class LeaveGuide(models.TransientModel):
    """The Time Off Rules page: general instructions of the company + every time off type with its description."""
    _name = "minigate.leave.guide"
    _description = "Time Off Rules"

    company_id = fields.Many2one("res.company", default=lambda self: self.env.company, readonly=True)
    instructions = fields.Html(
        string="General instructions",
        compute="_compute_instructions", inverse="_inverse_instructions", readonly=False,
    )
    # sanitize=False: built only by _compute_types_html from escaped names + mg_description (already cleaned when saved)
    types_html = fields.Html(string="Time off types", compute="_compute_types_html", sanitize=False)
    can_edit = fields.Boolean(compute="_compute_can_edit")

    def _compute_display_name(self):
        for guide in self:
            guide.display_name = _("Time Off Rules")

    @api.depends("company_id")
    def _compute_instructions(self):
        for guide in self:
            # sudo: employees may not read the company record; this one text is meant for them
            guide.instructions = guide.company_id.sudo().mg_leave_guide

    def _inverse_instructions(self):
        if not self._mg_is_manager():
            raise AccessError(_("Only Time Off managers can change the general instructions."))
        for guide in self:
            # sudo: Time Off managers (checked above) may not write the company record
            guide.company_id.sudo().mg_leave_guide = guide.instructions

    def _compute_can_edit(self):
        self.can_edit = self._mg_is_manager()

    @api.model
    def _mg_is_manager(self):
        return self.env.user.has_group("hr_holidays.group_hr_holidays_manager")

    @api.model
    def _mg_types(self, company):
        # sudo: employees of Odoo 20 may lack read access on time types; filtered by country like Odoo does
        Type = self.env["hr.work.entry.type"].sudo()
        country = company.country_id
        if country and Type.search_count([("country_id", "=", country.id)], limit=1):
            domain = [("country_id", "=", country.id)]
        else:
            domain = [("country_id", "=", False)]
        return Type.search(domain + [("time_off_selectable", "=", True), ("count_as", "=", "absence")])

    @api.depends("company_id")
    def _compute_types_html(self):
        for guide in self:
            # only the types HR has described: the page stays short (Odoo 20 alone ships dozens of time types)
            types = self._mg_types(guide.company_id).filtered("mg_description")
            if not types:
                guide.types_html = Markup('<p class="text-muted">%s</p>') % _(
                    "No time off type has a description yet. Time Off managers write it in the time off type, "
                    "in Detailed Description.")
                continue
            labels = {
                name: dict(types._fields[name]._description_selection(self.env))
                for name in ("request_unit", "leave_validation_type")
            }
            parts = []
            for t in types:
                needs = t.requires_allocation in (True, "yes")
                facts = [
                    _("Needs allocated days") if needs else _("No allocation needed"),
                    _("Taken in: %s", labels["request_unit"].get(t.request_unit, t.request_unit or "")),
                    _("Approval: %s", labels["leave_validation_type"].get(t.leave_validation_type, "")),
                ]
                parts.append(
                    Markup('<div class="o_mg_leave_type card mb-3"><div class="card-body">'
                           '<h4 class="card-title">%s</h4><p class="text-muted small mb-2">%s</p>%s</div></div>')
                    % (t.name, " · ".join(facts), t.mg_description)
                )
            parts.append(Markup('<p class="text-muted small">%s</p>') % _("Time off types without a description are not listed."))
            guide.types_html = Markup("").join(parts)

    @api.model
    def action_open(self):
        guide = self.create({})
        return {
            "type": "ir.actions.act_window",
            "name": _("Time Off Rules"),
            "res_model": self._name,
            "res_id": guide.id,
            "view_mode": "form",
            "views": [(self.env.ref("minigate_leave_type_description.leave_guide_view_form").id, "form")],
            "target": "current",
        }

    def action_save(self):
        return self.action_open()
