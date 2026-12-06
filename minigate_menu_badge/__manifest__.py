{
    "name": "Menu Badges: What's New in Each App",
    "summary": "A number on every app icon shows what is waiting for you: overdue activities, late tasks, "
               "unread messages, bills past due. Click it to open exactly those records.",
    "version": "17.0.1.0.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web", "mail"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_menu_badge/static/src/guide/guide.scss",
            "minigate_menu_badge/static/src/guide/content.js",
            "minigate_menu_badge/static/src/guide/icons.js",
            "minigate_menu_badge/static/src/guide/guide.js",
            "minigate_menu_badge/static/src/badge/*",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
