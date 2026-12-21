{
    "name": "Access Error Fix Pack",
    "summary": "Stop common 'You don't have access' errors that block whole screens, without giving anyone more "
               "rights: analytic account names, chatter with customer replies, confirming quotations.",
    "description": """
Access Error Fix Pack
=====================
In companies that limit who sees which contacts or opportunities (several companies, "own documents only"),
standard Odoo sometimes stops a whole screen with "You don't have access to Contact" or "... to Lead" although the
person only opened their OWN document. This pack fixes three of these cases. Nobody gets more rights: what the
person could not see before stays hidden.

* **Analytic account names** (Odoo 17-20): an analytic account linked to a customer the person may not see showed
  an access error everywhere the account appears (expenses, invoices, analytic distribution). Now the name is
  shown without the customer.
* **Chatter with a customer reply** (Odoo 19-20): when a customer of another company replied by email, opening
  the document failed while Odoo prepared the suggested recipients. Now the chatter opens; that customer is
  simply not proposed.
* **Confirm a quotation linked to a colleague's opportunity** (Odoo 18-20, part "Sales & CRM", installed
  automatically with Sales + CRM): the order is confirmed and the opportunity revenue updated; the colleague's
  opportunity stays private.

Each fix is active only on the Odoo versions that have the error (tested on clean Odoo Community 17, 18, 19, 20).
""",
    "version": "18.0.1.0.0",
    "category": "Hidden/Tools",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["mail", "analytic"],
    "data": [
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_access_error_fix/static/src/guide/guide.scss",
            "minigate_access_error_fix/static/src/guide/content.js",
            "minigate_access_error_fix/static/src/guide/icons.js",
            "minigate_access_error_fix/static/src/guide/guide.js",
        ],
    },
}
