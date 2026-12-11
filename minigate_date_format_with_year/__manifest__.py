{
    "name": "Date Format with Year",
    "summary": "Dates always show day, month and year (for example 09/12/2026) in lists, forms and the "
               "message history, instead of short forms that leave the year out.",
    "description": """
Date Format with Year
=====================
Recent Odoo versions shorten dates: a list can show «Dec 9» and the message history can show
«Dec 9, 2:30 PM» without a year, so you cannot tell this year from last year.

This app makes the web client show the full date in the date format of the user's language,
for example 09/12/2026 for Vietnamese or British English, 12/09/2026 for American English.

* Date and date-time fields in lists, forms and kanban cards (Odoo 19 and 20).
* Time of messages in the history of a record and in the discussion windows (Odoo 18, 19 and 20).
* The hover text of a message (Odoo 17 to 20).
* One switch in Settings; nothing is changed in the database.
""",
    "version": "18.0.1.0.0",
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
            "minigate_date_format_with_year/static/src/guide/guide.scss",
            "minigate_date_format_with_year/static/src/guide/content.js",
            "minigate_date_format_with_year/static/src/guide/icons.js",
            "minigate_date_format_with_year/static/src/guide/guide.js",
            "minigate_date_format_with_year/static/src/date_year.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
