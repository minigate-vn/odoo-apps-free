{
    "name": "Activity Deadlines on Working Days",
    "summary": "Activity deadlines computed by Odoo never fall on a week-end or a public holiday: "
               "they move to the next working day of your company's working hours.",
    "description": """
Activity Deadlines on Working Days
==================================
An activity type says "due in 1 day". Created on Friday, the activity is due on Saturday, nobody works,
and on Monday morning it is already red and overdue. The same happens with plans and automation rules.

* Deadlines that Odoo computes by itself move to the next working day: activity types ("due in N days"),
  chained activities, activity plans and automation rules "Schedule activity".
* Working days and public holidays come from the working hours of your company (Settings, Employees or Calendar).
* In a plan, an activity "N days before the plan date" moves to the working day before.
* Dates that people pick themselves are never changed. "Due today" stays today.
* On or off per company.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "18.0.1.0.0",
    "category": "Productivity/Discuss",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["mail", "resource"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_activity_working_day/static/src/guide/guide.scss",
            "minigate_activity_working_day/static/src/guide/content.js",
            "minigate_activity_working_day/static/src/guide/icons.js",
            "minigate_activity_working_day/static/src/guide/guide.js",
        ],
    },
}
