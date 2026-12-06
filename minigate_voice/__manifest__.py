{
    "name": "Voice Input & Read Aloud",
    "summary": "Speak instead of typing in any Odoo field, chatter or Discuss, and have any text, message or "
               "selection read aloud. Free: works with the browser's speech, or with your own private speech server "
               "(natural Vietnamese voices, voices made from a real person's recording, dictation in ~100 languages).",
    "description": "Why: after a customer call, typing a long note into Odoo is slow, so notes end up short or forgotten, "
                   "and long e-mails must be read word by word. With this app you click in any text box, press the "
                   "microphone and speak; select any text and press the speaker to hear it. Dictation and read-aloud for "
                   "every Odoo screen: browser speech out of the box, optional private speech server (Docker, included) "
                   "or any OpenAI-compatible speech API. Guide inside the app in English and Vietnamese.",
    "version": "18.0.1.4.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web", "mail", "base_setup"],
    "data": [
        "security/security.xml",
        "security/ir.model.access.csv",
        "views/custom_voice_views.xml",
        "views/res_config_settings_views.xml",
        "views/menus.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_voice/static/src/guide/guide.scss",
            "minigate_voice/static/src/guide/content.js",
            "minigate_voice/static/src/guide/icons.js",
            "minigate_voice/static/src/guide/guide.js",
            "minigate_voice/static/src/**/*",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
