"""Settings › Menu Badges: switch each source on or off, choose how often the numbers refresh."""
from odoo import api, fields, models

from .menu_badge import PARAM_OFF, PARAM_REFRESH

SOURCES = ['activities', 'discuss', 'calendar', 'todo', 'tasks', 'crm', 'invoices', 'time_off']


class ResConfigSettings(models.TransientModel):
    _inherit = 'res.config.settings'

    mgb_activities = fields.Boolean("Activities overdue or due today")
    mgb_discuss = fields.Boolean("Unread messages in Discuss")
    mgb_calendar = fields.Boolean("Meetings left today")
    mgb_todo = fields.Boolean("To-dos not done")
    mgb_tasks = fields.Boolean("Project tasks due today or overdue")
    mgb_crm = fields.Boolean("Leads and opportunities nobody owns")
    mgb_invoices = fields.Boolean("Overdue customer invoices and vendor bills")
    mgb_time_off = fields.Boolean("Time off requests to approve")
    mgb_refresh_minutes = fields.Integer("Refresh every (minutes)", default=2, config_parameter=PARAM_REFRESH)

    @api.model
    def get_values(self):
        res = super().get_values()
        off = self.env['minigate.menu.badge'].disabled_sources()
        res.update({f'mgb_{k}': k not in off for k in SOURCES})
        return res

    def set_values(self):
        super().set_values()
        off = self.env['minigate.menu.badge'].disabled_sources() - set(SOURCES)  # keep keys of sources from other modules
        off |= {k for k in SOURCES if not self[f'mgb_{k}']}
        self.env['minigate.menu.badge']._param(PARAM_OFF, ','.join(sorted(off)))
