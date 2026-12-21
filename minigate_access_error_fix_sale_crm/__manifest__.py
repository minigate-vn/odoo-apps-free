{
    "name": "Access Error Fix Pack - Sales & CRM",
    "summary": "Part of Access Error Fix Pack: confirm your own quotation even when its opportunity belongs to a "
               "colleague. Installed automatically with Sales + CRM.",
    "description": """
Access Error Fix Pack - Sales & CRM
===================================
Installed automatically when Access Error Fix Pack, Sales and CRM are installed.

A salesperson who sees only their own documents confirms their OWN quotation. The quotation is linked to an
opportunity of a colleague, so Odoo stops with "You don't have access to Lead/Opportunity" and the order cannot be
confirmed. With this part, only the "update the expected revenue of the opportunity" step runs with system rights:
the order is confirmed, the opportunity revenue is updated, and the salesperson still cannot open the colleague's
opportunity.
""",
    "version": "18.0.1.0.0",
    "category": "Sales/CRM",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["minigate_access_error_fix", "sale_crm"],
    "data": [],
    "images": ["static/description/banner.png"],
    "installable": True,
    "auto_install": True,
    "application": False,
}
