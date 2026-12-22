{
    "name": "Attachment Reminder",
    "summary": "Asks before you send an email that mentions an attachment but has none. "
               "Works in the chatter and in the full email window (quotations, invoices...).",
    "description": """
Attachment Reminder
===================
You write "please find the quotation attached", press Send and forget the file. The customer has to ask,
and you send a second email.

* When you press **Send** and the text mentions an attachment ("attached", "enclosed", "đính kèm"...)
  but no file is attached, Odoo asks: **Go back** to attach the file, or **Send anyway**.
* Works in the message box under every record and in the full email window
  (Send by email on quotations, invoices, purchase orders...). Files added by the email template count.
* Quoted older emails and your signature are not checked. Log notes and Discuss are never checked.
* Administrators can switch it off or change the list of words in Settings.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. No new table, nothing sent outside your Odoo.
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
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_attachment_reminder/static/src/guide/guide.scss",
            "minigate_attachment_reminder/static/src/guide/content.js",
            "minigate_attachment_reminder/static/src/guide/icons.js",
            "minigate_attachment_reminder/static/src/guide/guide.js",
            "minigate_attachment_reminder/static/src/js/attachment_reminder.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
