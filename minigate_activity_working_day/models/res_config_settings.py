from odoo import _, fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    mg_activity_working_day = fields.Boolean(related="company_id.mg_activity_working_day", readonly=False)
    mg_activity_calendar_id = fields.Many2one(related="company_id.resource_calendar_id", readonly=False,
                                              string="Company working hours")

    def mg_action_public_holidays(self):
        """List of the public holidays of the company working hours (Odoo shows it only in developer mode)."""
        self.ensure_one()
        calendar = self.company_id.resource_calendar_id
        action = self.env["ir.actions.actions"]._for_xml_id("resource.action_resource_calendar_leave_tree")
        action["name"] = action["display_name"] = _("Public holidays")
        action["domain"] = [("resource_id", "=", False), ("calendar_id", "in", [calendar.id, False])]
        action["context"] = {"default_calendar_id": calendar.id, "default_company_id": self.company_id.id}
        return action
