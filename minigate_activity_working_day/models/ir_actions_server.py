from odoo import models


class IrActionsServer(models.Model):
    _inherit = "ir.actions.server"

    # Automation rules «Schedule activity, due in N days»: Odoo adds N days to today; the flag lets mail.activity
    # move that computed date to a working day (only when N > 0: «today» stays today).
    def _run_action_next_activity_multi(self, eval_context=None):
        if self.activity_date_deadline_range > 0:
            self = self.with_context(mg_activity_shift=True)
        return super(IrActionsServer, self)._run_action_next_activity_multi(eval_context=eval_context)
