{
    "name": "Attachment Storage Report",
    "summary": "See which documents, file types and months fill your disk and your backups: "
               "a read-only report of attachment sizes with the largest files first.",
    "description": """
Attachment Storage Report
=========================
The disk and the backups keep growing and nobody knows why. Odoo shows the size of one file at a time only.

* Pivot and graph of attachment sizes by document type (Sales Order, Invoice, Contact...), file type and month.
* List of the largest files, with a button to open the document they belong to.
* "Disk size" counts a file once when several attachments share the same stored file.
* Shows where files are kept (file store or database) and which ones are pictures of a field.
* Read only: no delete button, nothing is changed.
* For administrators (Settings); can also be given to an IT person with the group "Attachment Storage: read the report".

Works in Odoo 17, 18, 19 and 20, Community and Enterprise. Nothing sent outside your Odoo.
""",
    "version": "18.0.1.0.0",
    "category": "Administration",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["base", "web"],
    "data": [
        "security/security.xml",
        "security/ir.model.access.csv",
        "views/attachment_storage_views.xml",
        "views/guide_views.xml",
    ],
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "minigate_attachment_storage_report/static/src/guide/guide.scss",
            "minigate_attachment_storage_report/static/src/guide/content.js",
            "minigate_attachment_storage_report/static/src/guide/icons.js",
            "minigate_attachment_storage_report/static/src/guide/guide.js",
        ],
    },
}
