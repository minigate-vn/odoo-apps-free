from odoo.tests.common import TransactionCase, tagged


@tagged("post_install", "-at_install")
class TestBridge(TransactionCase):
    def test_bridge_style_is_loaded(self):
        """The bridge style is part of the backend assets, so the numbers sit on the web_responsive icons."""
        paths = [p[0] for p in self.env["ir.asset"]._get_asset_paths("web.assets_backend", {})]
        self.assertIn("/minigate_menu_badge_web_responsive/static/src/web_responsive.scss", paths)

    def test_guide_menu(self):
        menu = self.env.ref("minigate_menu_badge_web_responsive.menu_guide")
        self.assertEqual(menu.action, self.env.ref("minigate_menu_badge_web_responsive.action_guide"))

    def test_badges_still_work(self):
        data = self.env["minigate.menu.badge"].get_badges()
        self.assertIn("apps", data)
        self.assertIn("refresh", data)
