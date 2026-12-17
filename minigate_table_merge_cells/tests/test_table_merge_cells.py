from odoo.tests import TransactionCase, tagged

# where the editor of each Odoo version is loaded (lazy bundles), and the files the app adds there
EDITOR_BUNDLE = "web_editor.assets_wysiwyg"
EDITOR_FILES = ("static/src/table_grid.js", "static/src/web_editor/merge_cells_17.js", "static/src/web_editor/toolbar.xml")


@tagged("post_install", "-at_install")
class TestTableMergeCells(TransactionCase):

    def _paths(self, bundle):
        return [p[0] if isinstance(p, (list, tuple)) else p for p in self.env["ir.asset"]._get_asset_paths(bundle, {})]

    def test_editor_files_loaded_with_the_editor(self):
        paths = self._paths(EDITOR_BUNDLE)
        for f in EDITOR_FILES:
            self.assertTrue(any(p.endswith("minigate_table_merge_cells/" + f) for p in paths), f)

    def test_grid_loaded_before_the_buttons(self):
        paths = [p for p in self._paths(EDITOR_BUNDLE) if "minigate_table_merge_cells/static/src/" in p and "/guide/" not in p]
        self.assertTrue(paths[0].endswith("table_grid.js"), paths)

    def test_guide_menu(self):
        menu = self.env.ref("minigate_table_merge_cells.menu_guide")
        self.assertEqual(menu.parent_id, self.env.ref("base.menu_users"))
        self.assertEqual(menu.action, self.env.ref("minigate_table_merge_cells.action_guide"))

    def test_vietnamese_terms(self):
        self.env["res.lang"]._activate_lang("vi_VN")
        self.env["ir.module.module"]._load_module_terms(["minigate_table_merge_cells"], ["vi_VN"], overwrite=True)
        menu = self.env.ref("minigate_table_merge_cells.menu_guide").with_context(lang="vi_VN")
        self.assertEqual(menu.name, "Hướng dẫn")
