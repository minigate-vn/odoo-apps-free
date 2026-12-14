from odoo import api, models

PARAM_ENABLED = "minigate_readable_incoming_emails.enabled"


def _param_bool(icp, key, default):
    """System parameter as a boolean. Odoo 20 has typed getters; 17-19 store the text 'True' / 'False'."""
    if hasattr(icp, "get_bool"):
        return icp.get_bool(key, default)
    return icp.get_param(key, str(default)) in ("True", "true", "1")


def _param_set_bool(icp, key, value):
    """Store a boolean so that «off» survives on every version.

    Odoo 17-19 delete a parameter that is set to False, and a missing parameter reads as the default (on).
    So «off» must be written as the text 'False'. Odoo 20 has a typed setter."""
    if hasattr(icp, "set_bool"):
        icp.set_bool(key, bool(value))
    else:
        icp.set_param(key, str(bool(value)))


class IrHttp(models.AbstractModel):
    _inherit = "ir.http"

    @api.model
    def _mg_readable_emails_flag(self):
        """True unless the administrator switched the app off in Settings."""
        # sudo: a normal user may not read system parameters, but the on/off flag is not secret.
        return _param_bool(self.env["ir.config_parameter"].sudo(), PARAM_ENABLED, True)

    def session_info(self):
        """Tell the web client whether the administrator switched the app off."""
        info = super().session_info()
        info["mg_readable_emails"] = self._mg_readable_emails_flag()
        return info
