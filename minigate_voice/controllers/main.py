import logging

import requests

from odoo import http
from odoo.http import request

_logger = logging.getLogger(__name__)
P = "minigate_voice."
MAX_AUDIO = 25 * 1024 * 1024
MAX_TEXT = 4000


def _conf():
    get = request.env["ir.config_parameter"].sudo().get_param
    return {
        "engine": get(P + "engine", "browser"),
        "url": (get(P + "url") or "").rstrip("/"),
        "key": get(P + "key") or "",
        "stt_model": get(P + "stt_model") or "whisper-1",
        "tts_model": get(P + "tts_model") or "tts-1",
        "voice": get(P + "voice") or "",
    }


def _headers(conf):
    return {"Authorization": f"Bearer {conf['key']}"} if conf["key"] else {}


def _error(message, status=502):
    return request.make_json_response({"error": message}, status=status)


class VoicePro(http.Controller):

    def _allowed(self):
        return request.env.user._is_internal()

    @http.route("/minigate_voice/config", type="jsonrpc", auth="user")
    def config(self):
        conf = _conf()
        active = conf["engine"] == "server" and bool(conf["url"]) and self._allowed()
        voices = []
        if active:
            try:
                res = requests.get(conf["url"] + "/voices", headers=_headers(conf), timeout=5)
                if res.ok:
                    voices = res.json().get("voices", [])
            except Exception:  # noqa: BLE001 — paid services have no voice list
                voices = []
        return {"active": active, "voices": voices, "voice": conf["voice"]}

    @http.route("/minigate_voice/stt", type="http", auth="user", methods=["POST"], csrf=True)
    def stt(self, audio=None, lang="", **kw):
        if not self._allowed():
            return _error("forbidden", 403)
        conf = _conf()
        if not audio:
            return _error("no audio", 400)
        data = audio.read(MAX_AUDIO + 1)
        if len(data) > MAX_AUDIO:
            return _error("audio too long", 413)
        files = {"file": (audio.filename or "speech.webm", data, audio.mimetype or "application/octet-stream")}
        form = {"model": conf["stt_model"], "response_format": "json"}
        if lang:
            form["language"] = lang.split("-")[0].lower()
        try:
            res = requests.post(conf["url"] + "/audio/transcriptions", headers=_headers(conf), files=files,
                                data=form, timeout=120)
        except requests.RequestException as exc:
            _logger.warning("Voice: speech server not reachable: %s", exc)
            return _error("server not reachable")
        if not res.ok:
            return _error(f"server error {res.status_code}: {res.text[:200]}")
        return request.make_json_response({"text": (res.json().get("text") or "").strip()})

    @http.route("/minigate_voice/tts", type="http", auth="user", methods=["POST"], csrf=True)
    def tts(self, text="", lang="", voice="", **kw):
        if not self._allowed():
            return _error("forbidden", 403)
        conf = _conf()
        text = (text or "").strip()[:MAX_TEXT]
        if not text:
            return _error("no text", 400)
        voice = voice or conf["voice"]
        if not voice and "api.openai.com" in conf["url"]:
            voice = "alloy"
        body = {"model": conf["tts_model"], "input": text, "voice": voice, "language": lang,
                "response_format": "wav" if "api.openai.com" not in conf["url"] else "mp3"}
        try:
            res = requests.post(conf["url"] + "/audio/speech", headers=_headers(conf), json=body, timeout=120)
        except requests.RequestException as exc:
            _logger.warning("Voice: speech server not reachable: %s", exc)
            return _error("server not reachable")
        if not res.ok:
            return _error(f"server error {res.status_code}: {res.text[:200]}")
        ctype = res.headers.get("Content-Type", "audio/wav")
        return request.make_response(res.content, headers=[("Content-Type", ctype), ("Cache-Control", "no-store")])
