import requests

from odoo import _, api, fields, models
from odoo.exceptions import UserError

from .res_config_settings import clear_view_cache

P = "minigate_voice."



class VoiceCustomVoice(models.Model):
    """A reading voice made from a short recording of one person, on your own speech server."""
    _name = "minigate.voice.custom.voice"
    _description = "Voice made from a recording"
    _order = "create_date desc"

    name = fields.Char("Voice name", required=True,
                       help="The name shown in the voice lists, e.g. «Lan – reception».")
    person = fields.Char("Whose voice", required=True, help="The person who recorded the sample.")
    consent = fields.Boolean(
        "The person agreed", help="This person agreed that the company makes and uses a reading voice from their "
                                  "recording. Without it the voice cannot be made.")
    sample = fields.Binary("Recording", attachment=True, required=True,
                           help="8 to 15 seconds of this person reading naturally, in a quiet room.")
    sample_filename = fields.Char("File name")
    state = fields.Selection([("draft", "Not made yet"), ("ready", "Ready"), ("error", "Failed")],
                             default="draft", required=True, readonly=True)
    seconds = fields.Float("Speech used (s)", readonly=True, digits=(4, 1))
    message = fields.Char(readonly=True)

    _name_uniq = models.Constraint("unique(name)", "Another voice already has this name.")

    def _server(self):
        get = self.env["ir.config_parameter"].sudo().get_str
        url = (get(P + "url") or "").rstrip("/")
        if get(P + "engine") != "server" or not url:
            raise UserError(_("Turn on the speech server first: Settings › Voice Input & Read Aloud › Speech server."))
        key = get(P + "key") or ""
        return url, ({"Authorization": f"Bearer {key}"} if key else {})

    @staticmethod
    def _detail(res):
        try:
            data = res.json()
            detail = data.get("detail") or data.get("error") or res.text
            return detail.get("message", detail) if isinstance(detail, dict) else detail
        except ValueError:
            return res.text[:300]

    def action_make_voice(self):
        for rec in self:
            if not rec.consent:
                raise UserError(_("Tick «The person agreed» first: a voice is only made with the person's consent."))
            if not rec.sample:
                raise UserError(_("Record or upload the sample first."))
            url, headers = self._server()
            data = rec.sample.content  # Odoo 20: a BinaryValue holding the raw bytes
            name = rec.sample_filename or rec.sample.filename or "sample.webm"
            try:
                res = requests.post(url + "/voices", headers=headers, timeout=180,
                                    data={"name": rec.name}, files={"file": (name, data)})
            except requests.RequestException as exc:
                raise UserError(_("Cannot reach the speech server: %s", exc)) from exc
            if res.ok:
                rec.write({"state": "ready", "seconds": res.json().get("seconds") or 0,
                           "message": _("Ready: pick «%s» in the voice lists (reload the page).", rec.name)})
            else:
                rec.write({"state": "error", "message": self._detail(res)})
        clear_view_cache(self.env)
        return True

    def action_use_as_default(self):
        self.ensure_one()
        if self.state != "ready":
            raise UserError(_("Make the voice first."))
        self.env["ir.config_parameter"].sudo().set_str(P + "voice", self.name)
        return {"type": "ir.actions.client", "tag": "display_notification",
                "params": {"title": _("Voice Input & Read Aloud"), "type": "success", "sticky": False,
                           "message": _("«%s» now reads for everyone who has not picked a voice.", self.name)}}

    def write(self, vals):
        if "name" in vals and any(rec.state == "ready" and rec.name != vals["name"] for rec in self):
            raise UserError(_("A voice that is ready cannot be renamed: delete it and make it again."))
        if "sample" in vals:
            vals.setdefault("state", "draft")
        return super().write(vals)

    @api.ondelete(at_uninstall=False)
    def _remove_from_server(self):
        ready = self.filtered(lambda r: r.state == "ready")
        if not ready:
            return
        url, headers = self._server()
        for rec in ready:
            try:
                res = requests.delete(f"{url}/voices/{requests.utils.quote(rec.name, safe='')}", headers=headers,
                                      timeout=30)
            except requests.RequestException as exc:
                raise UserError(_("Cannot reach the speech server: %s", exc)) from exc
            if not res.ok and res.status_code != 404:
                raise UserError(_("The speech server could not delete the voice: %s", self._detail(res)))
