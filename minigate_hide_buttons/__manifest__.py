{
    "name": "Hide Delete, Print and Export Buttons per User",
    "summary": "Protect your data: hide Delete, Print and Export user by user, so staff cannot casually "
               "export your customer list, print documents or delete records.",
    "version": "19.0.1.1.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": [
        "security/groups.xml",
        "views/res_users_views.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_hide_buttons/static/src/guide/guide.scss",
            "minigate_hide_buttons/static/src/guide/content.js",
            "minigate_hide_buttons/static/src/guide/icons.js",
            "minigate_hide_buttons/static/src/guide/guide.js",
            "minigate_hide_buttons/static/src/hide_buttons.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
