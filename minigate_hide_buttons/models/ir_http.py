from odoo import models


class IrHttp(models.AbstractModel):
    _inherit = "ir.http"

    def session_info(self):
        """Tell the web client which buttons to hide for this user. Read on every page load, so a change made by the
        administrator applies at the user's next reload (the browser's cached answers of has_group are not used)."""
        info = super().session_info()
        info["mg_hide_buttons"] = self.env.user._mg_hide_buttons()
        return info
