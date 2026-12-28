{
    "name": "Weekend & Holiday Delivery Date Warning",
    "summary": "Warn on the sales order when the delivery date falls on a week-end or a public holiday, "
               "and suggest the next working day. Nothing is blocked.",
    "description": """
Weekend & Holiday Delivery Date Warning
=======================================
A delivery promised on a Sunday or a public holiday: the warehouse is closed, the customer waits and somebody
has to call to set a new date. Odoo does not check the delivery date against the working days.

* A warning on the sales order when the delivery date is a week-end or a public holiday of the company working hours.
* It shows the next working day, and a button moves the date there (same hour) when you click it.
* Nothing is blocked and no date is changed by itself.
* On or off per company in the Sales settings; public holidays come from the working hours of the company.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "20.0.1.0.0",
    "category": "Sales/Sales",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["sale", "resource"],
    "data": [
        "views/sale_order_views.xml",
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_delivery_date_warning/static/src/guide/guide.scss",
            "minigate_delivery_date_warning/static/src/guide/content.js",
            "minigate_delivery_date_warning/static/src/guide/icons.js",
            "minigate_delivery_date_warning/static/src/guide/guide.js",
        ],
    },
}
