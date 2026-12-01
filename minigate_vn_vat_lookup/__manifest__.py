# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
{
    "name": "Vietnam Tax Code Lookup & Duplicate Check",
    "summary": "Type a Vietnamese tax code (MST) to auto-fill company name, address and "
               "taxpayer status; block duplicate tax codes; warn on duplicate email/phone",
    "version": "19.0.1.0.0",
    "category": "Sales/CRM",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["contacts", "phone_validation"],
    "external_dependencies": {"python": ["requests"]},
    "data": ["views/res_partner_views.xml"],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
