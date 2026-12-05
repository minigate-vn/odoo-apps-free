{
    "name": "Show User Name in Top Bar",
    "summary": "Always show the name of the logged-in user next to the avatar in the top bar. "
               "See at once which account you are working with.",
    "version": "18.0.1.1.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": ["views/guide_views.xml"],
    "assets": {
        "web.assets_backend": [
            "minigate_topbar_user_name/static/src/guide/guide.scss",
            "minigate_topbar_user_name/static/src/guide/content.js",
            "minigate_topbar_user_name/static/src/guide/icons.js",
            "minigate_topbar_user_name/static/src/guide/guide.js",
            "minigate_topbar_user_name/static/src/user_menu.xml",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
