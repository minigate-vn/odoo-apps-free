from odoo.tests import tagged
from odoo.tests.common import TransactionCase


@tagged("post_install", "-at_install")
class TestGuide(TransactionCase):

    def test_guide_menu(self):
        menu = self.env.ref("minigate_access_error_fix.menu_guide")
        self.assertEqual(self.env.ref("minigate_access_error_fix.action_guide").tag, "minigate_access_error_fix.guide")
        self.assertTrue(menu.action)
