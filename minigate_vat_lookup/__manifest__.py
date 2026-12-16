# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
{
    "name": "Company Tax ID Lookup & Duplicate Check",
    "summary": "Type a company tax ID (Vietnam, EU, UK, Norway, Switzerland, Taiwan, Japan, Australia): "
               "Odoo fills in the registered name and address and stops duplicate customers",
    "description": """
Why this app
============
Before: to add a new company, staff open the tax authority or company register website, copy the
name and the address and paste them into Odoo. Typing by hand often gets a letter wrong, and when two
people enter the same customer you end up with two cards.

With this app: type the tax ID on the contact card. Odoo asks the register of that country (for
Vietnam, the private service Casso), fills in the registered name and address, refuses a second card with the same tax ID, and warns you when
the email or phone number is already used by another contact.

Countries: Vietnam, the 27 EU countries and Northern Ireland (VIES), United Kingdom, Norway,
Switzerland, Taiwan, Japan and Australia. Some registers need a free key that you request yourself
(Vietnam Casso, United Kingdom, Japan, Australia). Other countries: duplicate check only.

For sales, accounting and customer service staff who add companies to Odoo.

It does not file tax returns, check e-invoices or check personal tax codes. For a sole trader, the
registered business name may be the person's own name. It needs
internet; when a register is down you can still type by hand.

A step-by-step guide (English / Vietnamese) is inside the app: Contacts > Tax Code Guide.
""",
    "version": "18.0.1.4.1",
    "category": "Sales/CRM",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["contacts", "phone_validation"],
    "external_dependencies": {"python": ["requests"]},
    "data": [
        "security/security.xml",
        "security/ir.model.access.csv",
        "data/vat_lookup_source_data.xml",
        "views/res_partner_views.xml",
        "views/vat_lookup_source_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_vat_lookup/static/src/guide/guide.scss",
            "minigate_vat_lookup/static/src/guide/content.js",
            "minigate_vat_lookup/static/src/guide/icons.js",
            "minigate_vat_lookup/static/src/guide/guide.js",
        ],
    },
}
