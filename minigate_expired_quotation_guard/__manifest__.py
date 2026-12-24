{
    "name": "Expired Quotation Guard",
    "summary": "Stops salespeople from confirming a quotation after its expiration date. "
               "A sales manager extends the date or approves it with a reason, written in the chatter.",
    "description": """
Expired Quotation Guard
=======================
A quotation was valid for 30 days. Two months later the customer says yes, a salesperson presses Confirm, and the
order goes out at the old price although costs went up. Odoo stops the customer from signing an expired quotation
online, but not your own team from confirming it.

* **Confirm** on a quotation whose expiration date has passed → a salesperson sees why it is blocked and who can help.
* A **sales manager** gets two choices: **Extend and confirm** (new expiration date) or **Confirm anyway** with a reason.
  Both are written in the chatter with the name of the manager.
* Orders confirmed after expiry get a filter: **Confirmed after expiry**.
* A yellow line on the quotation says it has expired, before anyone presses Confirm.
* Payments, the customer portal and automatic actions are never blocked. Switch on or off per company in Sales settings.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "20.0.1.0.0",
    "category": "Sales/Sales",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["sale"],
    "data": [
        "security/ir.access.csv",  # Odoo 20 replaced ir.model.access by ir.access
        "views/sale_order_views.xml",
        "views/expired_quotation_wizard_views.xml",
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_expired_quotation_guard/static/src/guide/guide.scss",
            "minigate_expired_quotation_guard/static/src/guide/content.js",
            "minigate_expired_quotation_guard/static/src/guide/icons.js",
            "minigate_expired_quotation_guard/static/src/guide/guide.js",
        ],
    },
}
