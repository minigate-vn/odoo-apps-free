from datetime import datetime

from odoo import _, models
from odoo.exceptions import UserError
from odoo.tools.misc import format_datetime

PARAM_ENABLED = "minigate_concurrent_edit_guard.enabled"
PARAM_EXCLUDED = "minigate_concurrent_edit_guard.excluded_models"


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


def _param_str(icp, key, default=""):
    if hasattr(icp, "get_str"):
        return icp.get_str(key, default)
    return icp.get_param(key, default)


class Base(models.AbstractModel):
    _inherit = "base"

    # ------------------------------------------------------------------ helpers
    def _mg_edit_guard_applies(self):
        """True when the guard must run for this model (switched on, not skipped, has write_date)."""
        if self._transient or not self._log_access:
            return False
        icp = self.env["ir.config_parameter"].sudo()  # system parameter, read-only here
        if not _param_bool(icp, PARAM_ENABLED, True):
            return False
        skipped = {m.strip() for m in (_param_str(icp, PARAM_EXCLUDED) or "").split(",") if m.strip()}
        return self._name not in skipped

    def _mg_edit_stamps(self, ids):
        """{id: ISO write_date with microseconds} straight from the database."""
        ids = [i for i in ids if i]
        if not ids or not self._log_access or self._transient:
            return {}
        self.env.flush_all()
        # table name comes from the model definition, values are bound parameters
        self.env.cr.execute('SELECT id, write_date FROM "%s" WHERE id IN %%s' % self._table, [tuple(ids)])  # noqa: S608 table name only
        return {rid: wd.isoformat() for rid, wd in self.env.cr.fetchall() if wd}

    def _mg_edit_attach_stamps(self, values_list):
        """Add the key __mg_wd to each returned dict. Only done for calls made by the app's own JavaScript."""
        if not self.env.context.get("mg_edit_stamp"):
            return values_list
        stamps = self._mg_edit_stamps([v.get("id") for v in values_list])
        for vals in values_list:
            if vals.get("id") in stamps:
                vals["__mg_wd"] = stamps[vals["id"]]
        return values_list

    def _mg_edit_guard_check(self, stamp):
        """Raise if another user saved this record after the moment the caller read it."""
        try:
            seen = datetime.fromisoformat(stamp)
        except (TypeError, ValueError):
            return
        # FOR UPDATE: if the other user is saving right now, wait for them and then compare
        self.env.cr.execute(
            'SELECT write_date, write_uid FROM "%s" WHERE id = %%s FOR UPDATE' % self._table, [self.id]  # noqa: S608 table name only
        )
        row = self.env.cr.fetchone()
        if not row or not row[0]:
            return
        changed_at, changed_by = row
        if changed_at <= seen or not changed_by or changed_by == self.env.uid:
            return  # nobody else touched it (own saves, chatter and buttons never block you)
        who = self.env["res.users"].sudo().browse(changed_by).name  # only the display name, to tell the user who
        raise UserError(
            _(
                "%(who)s changed this record at %(when)s, after you opened it.\n"
                "Nothing was saved, so their changes are safe.\n\n"
                "Copy what you typed, reload the page, then paste it back and save.",
                who=who or _("Another user"),
                when=format_datetime(self.env, changed_at, dt_format="short"),
            )
        )

    # ------------------------------------------------------------------ web client entry points
    def web_read(self, specification):
        # nested calls (x2many records) must not get the extra key: only the top-level result does
        res = super(Base, self.with_context(mg_edit_stamp=False)).web_read(specification)
        return self._mg_edit_attach_stamps(res)

    def web_save(self, vals, specification, next_id=None):
        stamp = self.env.context.get("mg_edit_wd")
        if stamp and vals and len(self) == 1 and self.id and self._mg_edit_guard_applies():
            self._mg_edit_guard_check(stamp)
        res = super(Base, self.with_context(mg_edit_stamp=False)).web_save(vals, specification, next_id=next_id)
        return self._mg_edit_attach_stamps(res)
