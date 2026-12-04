import requests

from odoo import _, api, fields, models
from odoo.exceptions import UserError

P = "minigate_voice."


def clear_view_cache(env):
    """The voice list of the settings screen is read from the speech server when the screen is built, and Odoo
    keeps built screens in a cache: empty it after the server or its voices change."""
    transaction = getattr(env, "transaction", None)
    if transaction is not None and hasattr(transaction, "invalidate_ormcache"):  # Odoo 20
        transaction.invalidate_ormcache("templates")
    else:
        env.registry.clear_cache("templates")


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    mg_voice_engine = fields.Selection(
        [("browser", "Browser (free, built in)"), ("server", "Speech server")],
        string="Speech Engine", default="browser", config_parameter=P + "engine",
        help="Browser: the speech of Chrome/Edge/Safari. Speech server: your own speech server (folder voice_server of this app), OpenAI, or any "
             "OpenAI-compatible speech API.")
    mg_voice_url = fields.Char(
        "Server Address", default="http://voice-server:9300/v1", config_parameter=P + "url",
        help="Base address of the speech API, ending with /v1. Your own server: http://voice-server:9300/v1. "
             "OpenAI: https://api.openai.com/v1")
    mg_voice_key = fields.Char("API Key", config_parameter=P + "key",
                                help="The VOICE_KEY of your server, or the key of the paid service.")
    mg_voice_stt_model = fields.Char("Dictation Model", default="whisper-1", config_parameter=P + "stt_model",
                                      help="Ignored by your own server. OpenAI: whisper-1 or gpt-4o-transcribe.")
    mg_voice_tts_model = fields.Char("Reading Model", default="tts-1", config_parameter=P + "tts_model",
                                      help="Ignored by your own server. OpenAI: tts-1 or gpt-4o-mini-tts.")
    mg_voice_voice = fields.Selection(
        selection="_mg_voice_voice_options", string="Default Voice", config_parameter=P + "voice",
        help="The voices of your speech server (each person can still pick another one with the ⚙ button). "
             "OpenAI: alloy, nova, shimmer…")

    @api.model
    def _mg_voice_voice_options(self):
        get = self.env["ir.config_parameter"].sudo().get_param
        url, key, current = (get(P + "url") or "").rstrip("/"), get(P + "key") or "", get(P + "voice") or ""
        options = []
        if url:
            try:
                res = requests.get(url + "/voices", headers={"Authorization": f"Bearer {key}"} if key else {},
                                   timeout=3)
                if res.ok:
                    options = [(v["id"], v.get("name") or v["id"]) for v in res.json().get("voices", [])]
            except Exception:  # noqa: BLE001 — server off or a paid service without a voice list
                options = []
        if not options:
            options = [(v, v) for v in ("alloy", "nova", "shimmer", "echo", "onyx", "fable")]
        if current and current not in dict(options):
            options.insert(0, (current, current))
        return options

    def set_values(self):
        get = self.env["ir.config_parameter"].sudo().get_param
        before = (get(P + "engine"), get(P + "url"), get(P + "key"))
        res = super().set_values()
        if before != (get(P + "engine"), get(P + "url"), get(P + "key")):
            clear_view_cache(self.env)
        return res

    def action_mg_voice_test(self):
        self.ensure_one()
        self.set_values()
        url = (self.mg_voice_url or "").rstrip("/")
        if not url:
            raise UserError(_("Fill in the server address first."))
        headers = {"Authorization": f"Bearer {self.mg_voice_key}"} if self.mg_voice_key else {}
        try:
            res = requests.get(url + "/models", headers=headers, timeout=10)
        except requests.RequestException as exc:
            raise UserError(_("Cannot reach %(url)s: %(err)s", url=url, err=exc)) from exc
        if res.status_code == 401:
            raise UserError(_("The server refused the key (401). Check the API key."))
        if res.status_code >= 400:
            raise UserError(_("The server answered with error %(code)s: %(body)s", code=res.status_code,
                              body=res.text[:300]))
        voices = 0
        try:
            voices = len(requests.get(url + "/voices", headers=headers, timeout=10).json().get("voices", []))
        except Exception:  # noqa: BLE001 — a paid service has no voice list
            voices = 0
        message = _("Connected. %s voices available.", voices) if voices else _("Connected.")
        return {"type": "ir.actions.client", "tag": "display_notification",
                "params": {"title": _("Voice Input & Read Aloud"), "message": message, "type": "success", "sticky": False}}
