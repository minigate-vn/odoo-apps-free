{
    "name": "Forward Discuss Messages",
    "summary": "Forward one or several Discuss messages, with their files, to a colleague or to a channel you are in. "
               "The receiver sees who wrote the message first.",
    "description": """
Forward Discuss Messages
========================
Odoo Discuss has no Forward button: to pass a message and its files from one channel to a colleague or to another
channel you have to copy the text, download the files and send everything again, and the receiver does not know
who wrote it first.

* Hover a message in a Discuss channel or chat and press **Forward**.
* Tick more messages of the same conversation if needed (up to 50).
* Choose a colleague (a direct chat is opened for you) or a channel you are a member of, and press **Forward**.
* The receiver sees "Forwarded from <author> - <date>", the original text and a copy of the files.

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Uses the access rights of Discuss: you can only forward
messages you can read, to channels you are in.
""",
    "version": "18.0.1.0.0",
    "category": "Productivity/Discuss",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["mail"],
    "data": [
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_discuss_forward/static/src/guide/guide.scss",
            "minigate_discuss_forward/static/src/guide/content.js",
            "minigate_discuss_forward/static/src/guide/icons.js",
            "minigate_discuss_forward/static/src/guide/guide.js",
            "minigate_discuss_forward/static/src/js/forward_dialog.js",
            "minigate_discuss_forward/static/src/js/forward_dialog.xml",
            "minigate_discuss_forward/static/src/js/forward_dialog.scss",
            "minigate_discuss_forward/static/src/js/message_action.js",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
