{
    "name": "Inactive Users Report",
    "summary": "List the internal users who did not log in for 30, 60 or 90 days, and remind administrators every week. "
               "Nobody is locked out.",
    "description": """
Inactive Users Report
=====================
Accounts of people who left stay open, and on Odoo Enterprise every user is paid for. Odoo shows the last login
of each user, but no list of who has not logged in for a long time.

* Settings › Users & Companies › Inactive Users: internal users, last login, days without login, the longest first.
* Filters: no login for 30, 60 or 90 days, never logged in.
* Weekly reminder to administrators inside Odoo (on or off, number of days in Settings).
* Read only: no user is locked, archived or changed. The administrator decides.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "18.0.1.0.0",
    "category": "Administration",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["mail"],
    "data": [
        "security/security.xml",
        "security/ir.model.access.csv",
        "data/data.xml",
        "views/inactive_user_views.xml",
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_inactive_users_report/static/src/guide/guide.scss",
            "minigate_inactive_users_report/static/src/guide/content.js",
            "minigate_inactive_users_report/static/src/guide/icons.js",
            "minigate_inactive_users_report/static/src/guide/guide.js",
        ],
    },
}
