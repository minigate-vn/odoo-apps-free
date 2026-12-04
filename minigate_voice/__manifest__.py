{
    "name": "Voice Input & Read Aloud",
    "summary": "Speak instead of typing in any Odoo field, chatter or Discuss, and have any text, message or "
               "selection read aloud. Free: works with the browser's speech, or with your own private speech server "
               "(natural Vietnamese voices, voices made from a real person's recording, dictation in ~100 languages).",
    "description": "Dictation and read-aloud for every Odoo screen. Browser speech out of the box; optional private "
                   "speech server (Docker, included) or any OpenAI-compatible speech API.",
    "version": "19.0.1.3.1",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web", "mail", "base_setup"],
    "data": [
        "security/ir.model.access.csv",
        "views/custom_voice_views.xml",
        "views/res_config_settings_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_voice/static/src/**/*",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
