{
    "name": "Confirm Before Emailing Customers",
    "summary": "Shows who outside your company will receive a message, before it is sent. "
               "Stops internal remarks from reaching customers by mistake.",
    "description": """
Confirm Before Emailing Customers
=================================
"Send message" and "Log note" sit side by side under every document. Someone writes "this customer always pays
late" in the wrong box, presses Send, and the customer, who follows the quotation, receives it by email.

* When you press **Send** under a document and people outside your company will receive the message by email,
  Odoo shows their names and email addresses and asks: **Send**, or **Go back** (your text stays).
* The list is computed by Odoo's own rule: followers of the document, people you mention, suggested recipients.
* In the full email window, a yellow line shows who outside the company will receive the email.
* Log notes and Discuss are never checked. Each user can switch the question off for themselves in their preferences;
  administrators switch it off for the company or ask only from a number of outside people.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "18.0.1.0.0",
    "category": "Productivity/Discuss",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["mail"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/res_users_views.xml",
        "views/mail_compose_message_views.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_confirm_external_email/static/src/guide/guide.scss",
            "minigate_confirm_external_email/static/src/guide/content.js",
            "minigate_confirm_external_email/static/src/guide/icons.js",
            "minigate_confirm_external_email/static/src/guide/guide.js",
            "minigate_confirm_external_email/static/src/js/confirm_external.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
