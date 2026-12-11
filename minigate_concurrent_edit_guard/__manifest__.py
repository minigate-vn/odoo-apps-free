{
    "name": "Concurrent Edit Guard",
    "summary": "Stop two people from silently overwriting each other: if someone else saved the "
               "record while you had it open, you are warned and nothing is overwritten.",
    "description": """
Concurrent Edit Guard
=====================
Two colleagues open the same record. One saves. The other, who still sees the old values,
saves a minute later and the first person's work is silently lost.

With this app, when you press Save the server checks whether another user changed the record
after you opened it. If yes, nothing is saved and you get a clear message. If not, saving works
as usual.

* Works on every form of every app, no setting needed after installation.
* Administrators can switch it off, or skip chosen models, in Settings.
* Does not change your data and adds no database tables.
""",
    "version": "17.0.1.0.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_concurrent_edit_guard/static/src/guide/guide.scss",
            "minigate_concurrent_edit_guard/static/src/guide/content.js",
            "minigate_concurrent_edit_guard/static/src/guide/icons.js",
            "minigate_concurrent_edit_guard/static/src/guide/guide.js",
            "minigate_concurrent_edit_guard/static/src/concurrent_edit_guard.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
