{
    "name": "Readable Incoming Emails",
    "summary": "White or very faint text in received emails (for example from an email written in dark mode) "
               "is shown in a readable colour in the chatter and in Discuss. The stored email is not changed.",
    "description": """
Readable Incoming Emails
========================
A customer writes from Outlook, Gmail or Apple Mail in dark mode: white text on a black background.
Odoo keeps the white text but drops the black background, so in the history of the record the email
looks empty. People have to select the text with the mouse to read it, or think the customer sent nothing.

This app checks every message when it is shown. Where the text colour is almost the same as the colour
behind it (contrast below 2 to 1), the text is shown in a readable colour: dark on a light screen,
light on a dark screen. Colours that can be read (red, blue, grey signatures) are kept.

* Works in the history of every record (chatter), in Discuss and in chat windows.
* Old emails are readable too: nothing is changed in the database, only what is shown.
* Works both ways: light text on a light screen, dark text on a dark screen.
* One switch in Settings.
""",
    "version": "20.0.1.0.0",
    "category": "Productivity/Discuss",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web", "mail"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_readable_incoming_emails/static/src/guide/guide.scss",
            "minigate_readable_incoming_emails/static/src/guide/content.js",
            "minigate_readable_incoming_emails/static/src/guide/icons.js",
            "minigate_readable_incoming_emails/static/src/guide/guide.js",
            "minigate_readable_incoming_emails/static/src/contrast.js",
            "minigate_readable_incoming_emails/static/src/readable_emails.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
