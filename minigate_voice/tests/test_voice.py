# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
import base64
from unittest.mock import MagicMock, patch

from odoo.exceptions import AccessError, UserError
from odoo.tests import HttpCase, TransactionCase, new_test_user, tagged

P = "minigate_voice."
try:  # Odoo 20: binary fields take a BinaryValue; older versions take base64 text
    from odoo.tools import BinaryBytes
    SAMPLE = BinaryBytes(b"RIFF fake sample", "lan.wav")
except ImportError:
    SAMPLE = base64.b64encode(b"RIFF fake sample")
POST = "odoo.addons.minigate_voice.models.custom_voice.requests.post"


@tagged("post_install", "-at_install")
class TestVoice(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.param = cls.env["ir.config_parameter"].sudo()
        # Odoo 20 renamed get_param / set_param to get_str / set_str
        cls.get = getattr(cls.param, "get_str", None) or cls.param.get_param
        cls.set = getattr(cls.param, "set_str", None) or cls.param.set_param
        cls.staff = new_test_user(cls.env, login="mg_voice_staff", groups="base.group_user")
        cls.manager = new_test_user(cls.env, login="mg_voice_manager",
                                    groups="base.group_user,minigate_voice.group_voice_manager")

    def _use_server(self):
        self.set(P + "engine", "server")
        self.set(P + "url", "http://voice-server.test:9300/v1")
        self.set(P + "key", "secret")

    def _voice(self, **vals):
        return self.env["minigate.voice.custom.voice"].create(dict({"name": "Lan - reception", "person": "Lan",
                                                                    "sample": SAMPLE, "sample_filename": "lan.wav"}, **vals))

    # --- settings -------------------------------------------------------------------------------------------
    def test_settings_are_saved(self):
        settings = self.env["res.config.settings"].create({"mg_voice_engine": "server",
                                                           "mg_voice_url": "http://voice-server.test:9300/v1",
                                                           "mg_voice_key": "secret"})
        with patch("odoo.addons.minigate_voice.models.res_config_settings.requests.get", side_effect=OSError):
            settings.execute()
        self.assertEqual(self.get(P + "engine"), "server")
        self.assertEqual(self.get(P + "url"), "http://voice-server.test:9300/v1")

    def test_default_engine_is_browser(self):
        self.assertEqual(self.env["res.config.settings"].create({}).mg_voice_engine, "browser")

    # --- voices from a recording ----------------------------------------------------------------------------
    def test_voice_needs_consent(self):
        self._use_server()
        voice = self._voice()
        with self.assertRaises(UserError):
            voice.action_make_voice()
        self.assertEqual(voice.state, "draft")

    def test_voice_needs_the_speech_server(self):
        self.set(P + "engine", "browser")
        with self.assertRaises(UserError):
            self._voice(consent=True).action_make_voice()

    def test_make_voice_on_the_server(self):
        self._use_server()
        voice = self._voice(consent=True)
        answer = MagicMock(ok=True)
        answer.json.return_value = {"seconds": 11.5}
        with patch(POST, return_value=answer) as post:
            voice.action_make_voice()
        self.assertEqual(post.call_args.args[0], "http://voice-server.test:9300/v1/voices")
        self.assertEqual(post.call_args.kwargs["headers"], {"Authorization": "Bearer secret"})
        self.assertEqual(voice.state, "ready")
        self.assertEqual(voice.seconds, 11.5)
        # a ready voice keeps its name, and can become the default voice
        with self.assertRaises(UserError):
            voice.name = "Another name"
        voice.action_use_as_default()
        self.assertEqual(self.get(P + "voice"), "Lan - reception")

    def test_server_error_is_shown_on_the_voice(self):
        self._use_server()
        voice = self._voice(consent=True)
        answer = MagicMock(ok=False, text="too short")
        answer.json.side_effect = ValueError
        with patch(POST, return_value=answer):
            voice.action_make_voice()
        self.assertEqual(voice.state, "error")
        self.assertIn("too short", voice.message)

    # --- access rights --------------------------------------------------------------------------------------
    def test_every_employee_gets_the_user_group(self):
        self.assertTrue(self.staff.has_group("minigate_voice.group_voice_user"))
        self.assertFalse(self.staff.has_group("minigate_voice.group_voice_manager"))
        self.assertTrue(self.env.ref("base.user_admin").has_group("minigate_voice.group_voice_manager"))

    def test_staff_can_read_but_not_make_voices(self):
        voice = self._voice()
        Voice = self.env["minigate.voice.custom.voice"].with_user(self.staff)
        self.assertEqual(Voice.search([("id", "=", voice.id)]), voice.with_user(self.staff))
        with self.assertRaises(AccessError):
            Voice.create({"name": "x", "person": "x", "sample": SAMPLE})
        with self.assertRaises(AccessError):
            voice.with_user(self.staff).unlink()

    def test_manager_can_make_voices(self):
        voice = self.env["minigate.voice.custom.voice"].with_user(self.manager).create(
            {"name": "Minh", "person": "Minh", "sample": SAMPLE})
        self.assertEqual(voice.state, "draft")
        voice.unlink()

    # --- guide ----------------------------------------------------------------------------------------------
    def test_guide_menu(self):
        action = self.env.ref("minigate_voice.action_guide")
        self.assertEqual(action.tag, "minigate_voice.guide")
        menu = self.env.ref("minigate_voice.menu_guide")
        self.assertEqual(menu.parent_id, self.env.ref("minigate_voice.menu_root"))
        self.assertIn(menu, self.env["ir.ui.menu"].with_user(self.staff).search([("id", "=", menu.id)]))


@tagged("post_install", "-at_install")
class TestVoiceBrowser(HttpCase):

    def test_config_route(self):
        """The top-bar buttons ask the server which engine to use: the browser by default."""
        self.authenticate("admin", "admin")
        res = self.url_open("/minigate_voice/config", data='{"jsonrpc": "2.0", "method": "call", "params": {}}',
                            headers={"Content-Type": "application/json"})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["result"]["active"], False)

    def test_top_bar_and_guide(self):
        """In the browser: the microphone and speaker are in the top bar and the Guide opens."""
        code = """
            (async () => {
                const wait = async (sel) => { for (let i = 0; i < 100; i++) { if (document.querySelector(sel)) return; await new Promise(r => setTimeout(r, 100)); } throw new Error("missing " + sel); };
                await wait(".o_mg_voice_mic");
                await wait(".o_mg_voice_speaker");
                await odoo.__WOWL_DEBUG__.root.env.services.action.doAction("minigate_voice.action_guide");
                await wait(".o_mg_guide [data-act='lang']");
                console.log("test successful");
            })();
        """
        self.browser_js("/odoo", code, ready="", login="admin", timeout=60)
