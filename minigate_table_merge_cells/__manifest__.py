{
    "name": "Merge & Split Table Cells",
    "summary": "Merge selected table cells into one, and split them again, in the text editor of Odoo "
               "(notes, descriptions, quotation terms, emails). Rectangles of any size, undo with Ctrl+Z.",
    "description": """
Merge & Split Table Cells
=========================
Tables in the Odoo text editor cannot merge cells: a title over three columns or a cell two rows high has to be
copied from Word or Google Docs, and cannot be split again afterwards.

* Select a block of cells (2 x 2, a row, a column...) and press **Merge cells** in the toolbar.
* The text of all the cells is kept, in the first cell.
* Select the text of a merged cell and press **Split cell** (or type /split) to get the single cells back.
* Undo with Ctrl+Z. The table is saved as normal HTML (colspan / rowspan) and stays correct if the app is removed.

For Odoo 17, 18 and 19. Odoo 20 already has this feature in its editor.
""",
    "version": "17.0.1.0.0",
    "category": "Productivity",
    "author": "MINIGATE Technology Co., Ltd.",
    "website": "https://minigate.com.vn",
    "support": "lienhe@minigate.com.vn",
    "license": "LGPL-3",
    "depends": ["web_editor"],
    "data": [
        "views/guide_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "minigate_table_merge_cells/static/src/guide/guide.scss",
            "minigate_table_merge_cells/static/src/guide/content.js",
            "minigate_table_merge_cells/static/src/guide/icons.js",
            "minigate_table_merge_cells/static/src/guide/guide.js",
        ],
        # the editor itself is loaded only when needed: Odoo 17 web_editor.assets_wysiwyg, Odoo 19 html_editor.assets_editor
        "web_editor.assets_wysiwyg": [
            "minigate_table_merge_cells/static/src/table_grid.js",
            "minigate_table_merge_cells/static/src/web_editor/merge_cells_17.js",
            "minigate_table_merge_cells/static/src/web_editor/toolbar.xml",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "application": False,
}
