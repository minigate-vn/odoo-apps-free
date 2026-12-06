from odoo import api, fields, models

GROUPS = {
    "mg_hide_delete": "minigate_hide_buttons.group_hide_delete",
    "mg_hide_print": "minigate_hide_buttons.group_hide_print",
    "mg_hide_export": "minigate_hide_buttons.group_hide_export",
}


class ResUsers(models.Model):
    _inherit = "res.users"

    mg_hide_delete = fields.Boolean(
        "Hide the Delete button", compute="_compute_mg_hide", inverse="_inverse_mg_hide_delete",
        help="This user does not see «Delete» in the Actions menu of lists, forms and kanban cards.")
    mg_hide_print = fields.Boolean(
        "Hide the Print menu", compute="_compute_mg_hide", inverse="_inverse_mg_hide_print",
        help="This user does not see the Print menu (reports) of lists, forms and kanban views.")
    mg_hide_export = fields.Boolean(
        "Hide the Export menu", compute="_compute_mg_hide", inverse="_inverse_mg_hide_export",
        help="This user does not see «Export» in the Actions menu, nor the export button of lists.")

    @api.depends("group_ids")
    def _compute_mg_hide(self):
        groups = {field: self.env.ref(xmlid) for field, xmlid in GROUPS.items()}
        for user in self:
            for field, group in groups.items():
                user[field] = group in user.group_ids

    def _mg_set_group(self, field):
        group = self.env.ref(GROUPS[field])
        for user in self:
            if user[field] != (group in user.group_ids):
                user.write({"group_ids": [(4 if user[field] else 3, group.id)]})

    def _mg_hide_buttons(self):
        """{"delete": bool, "print": bool, "export": bool}: what the web client hides for this user."""
        self.ensure_one()
        return {name: self.has_group(f"minigate_hide_buttons.group_hide_{name}") for name in ("delete", "print", "export")}

    def _inverse_mg_hide_delete(self):
        self._mg_set_group("mg_hide_delete")

    def _inverse_mg_hide_print(self):
        self._mg_set_group("mg_hide_print")

    def _inverse_mg_hide_export(self):
        self._mg_set_group("mg_hide_export")
