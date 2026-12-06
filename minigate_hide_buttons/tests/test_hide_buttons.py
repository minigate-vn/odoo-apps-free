from odoo.tests import TransactionCase, tagged

MOD = "minigate_hide_buttons"


@tagged("post_install", "-at_install")
class TestHideButtons(TransactionCase):

    def setUp(self):
        super().setUp()
        self.user = self.env["res.users"].create({
            "name": "Hide Buttons Test", "login": "mg_hide_buttons_test",
            "groups_id": [(6, 0, [self.env.ref("base.group_user").id])],
        })

    def test_nothing_hidden_by_default(self):
        self.assertFalse(self.user.mg_hide_delete or self.user.mg_hide_print or self.user.mg_hide_export)
        self.assertFalse(self.env.ref("base.user_admin").mg_hide_delete)

    def test_tick_and_untick(self):
        self.user.mg_hide_delete = True
        self.user.mg_hide_export = True
        self.assertTrue(self.user.has_group("minigate_hide_buttons.group_hide_delete"))
        self.assertTrue(self.user.has_group("minigate_hide_buttons.group_hide_export"))
        self.assertFalse(self.user.has_group("minigate_hide_buttons.group_hide_print"))
        self.user.mg_hide_delete = False
        self.assertFalse(self.user.has_group("minigate_hide_buttons.group_hide_delete"))
        self.assertTrue(self.user.has_group("base.group_user"), "other groups are kept")

    def test_session_info(self):
        self.user.mg_hide_print = True
        self.assertEqual(self.user._mg_hide_buttons(), {"delete": False, "print": True, "export": False})

    def test_user_form_tab(self):
        """The user form has the «Hidden Buttons» tab with the three boxes."""
        arch = self.env["res.users"].get_view(self.env.ref("base.view_users_form").id, "form")["arch"]
        self.assertIn("mg_hidden_buttons", arch)
        for name in ("mg_hide_delete", "mg_hide_print", "mg_hide_export"):
            self.assertIn(name, arch)

    def test_web_client_patch_loaded(self):
        """The screen part (hide_buttons.js) and the guide are part of the backend assets."""
        paths = [p[0] if isinstance(p, (list, tuple)) else p
                 for p in self.env["ir.asset"]._get_asset_paths("web.assets_backend", {})]
        for name in ("hide_buttons.js", "guide/content.js", "guide/icons.js", "guide/guide.js", "guide/guide.scss"):
            self.assertTrue(any(p.endswith(f"/{MOD}/static/src/{name}") for p in paths), name)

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

    def test_only_admin_changes_boxes(self):
        """A normal user cannot tick the boxes for himself (the groups are given by an administrator only)."""
        from odoo.exceptions import AccessError
        with self.assertRaises(AccessError):
            self.user.with_user(self.user).sudo(False).write({"mg_hide_delete": True})
