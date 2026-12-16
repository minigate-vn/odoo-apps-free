{
    "name": "Leave Type Description",
    "summary": "Write a description for each time off type, show it on the request as soon as the type is chosen, "
               "a Time Off Rules page for every employee, and a clear message when a request cannot be approved.",
    "description": """
Leave Type Description
======================
Employees see only the name of a time off type ("Paid Time Off", "Sick Time Off", "Unpaid") and do not know
when to use it, what paper to bring or how many days before they must ask. They ask HR again or pick the wrong type.

* HR writes a **description** for each time off type (bold, lists, links; translatable).
* The employee creates a request, chooses the type: the description is **shown on the request** at once.
* Menu **Time Off > Time Off Rules**: the company's general instructions and every time off type with its
  description on one page, for every employee. Time Off managers edit the general instructions there.
* When a request cannot be approved because it has no working day, the message says **who, which dates,
  which working schedule and why** (public holiday, other approved time off, or days off of the schedule),
  instead of only "not supposed to work during that period".
""",
    "version": "17.0.1.0.0",
    "category": "Human Resources/Time Off",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["hr_holidays"],
    "data": [
        "security/ir.model.access.csv",
        "views/leave_type_views.xml",
        "views/hr_leave_views.xml",
        "views/leave_guide_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_leave_type_description/static/src/guide/guide.scss",
            "minigate_leave_type_description/static/src/guide/content.js",
            "minigate_leave_type_description/static/src/guide/icons.js",
            "minigate_leave_type_description/static/src/guide/guide.js",
        ],
    },
}
