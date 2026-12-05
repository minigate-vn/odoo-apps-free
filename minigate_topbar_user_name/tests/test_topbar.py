# Tests for Show User Name in Top Bar. The name itself is checked in a real browser by
# ops/odoo-apps/kiem_tra_topbar_user_name.mjs (name shown, database name only in developer mode).
from odoo.tests import TransactionCase, tagged

MOD = "minigate_topbar_user_name"


@tagged("post_install", "-at_install")
class TestTopbar(TransactionCase):

    def _paths(self):
        return [p[0] if isinstance(p, (list, tuple)) else p
                for p in self.env["ir.asset"]._get_asset_paths("web.assets_backend", {})]

    def test_user_menu_template_loaded(self):
        """The top bar template change is part of the backend assets."""
        self.assertTrue(any(p.endswith(f"/{MOD}/static/src/user_menu.xml") for p in self._paths()))

    def test_template_keeps_database_for_debug_only(self):
        """The database name stays hidden unless developer mode is on (template text)."""
        from odoo.tools.misc import file_open
        with file_open(f"{MOD}/static/src/user_menu.xml") as f:
            xml = f.read()
        self.assertIn("oe_topbar_name", xml)
        self.assertIn("d-lg-inline-block", xml)
        self.assertTrue("debugMode.isActive()" in xml or "env.debug" in xml)

    def test_guide_assets_loaded(self):
        """The in-app Guide (content, icons, screen) is part of the backend assets."""
        paths = self._paths()
        for name in ("content.js", "icons.js", "guide.js", "guide.scss"):
            self.assertTrue(any(p.endswith(f"/{MOD}/static/src/guide/{name}") for p in paths), name)

    def test_guide_menu(self):
        """Settings › Users & Companies › Guide opens the guide."""
        menu = self.env.ref(f"{MOD}.menu_guide")
        self.assertEqual(menu.parent_id, self.env.ref("base.menu_users"))
        self.assertEqual(menu.action._name, "ir.actions.client")
        self.assertEqual(menu.action.tag, f"{MOD}.guide")

    def test_guide_pictures(self):
        """Every picture the guide uses exists in English and Vietnamese."""
        import re
        from odoo.tools.misc import file_open, file_path
        with file_open(f"{MOD}/static/src/guide/content.js") as f:
            imgs = set(re.findall(r'img:\s*"([\w-]+)"', f.read()))
        self.assertTrue(imgs)
        for lang in ("en", "vi"):
            for img in imgs:
                self.assertTrue(file_path(f"{MOD}/static/guide/{lang}/{img}.webp"), f"{lang}/{img}")

    def test_no_data_added(self):
        """The app adds no model and no field: uninstalling leaves the database as it was."""
        added = self.env["ir.model.data"].search([
            ("module", "=", MOD), ("model", "in", ("ir.model", "ir.model.fields", "ir.model.access"))])
        self.assertFalse(added)
        kinds = set(self.env["ir.model.data"].search([("module", "=", MOD)]).mapped("model"))
        self.assertLessEqual(kinds, {"ir.actions.client", "ir.ui.menu"})
