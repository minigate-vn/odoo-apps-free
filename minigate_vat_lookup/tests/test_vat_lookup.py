# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
import json
from unittest.mock import patch

from odoo.exceptions import UserError, ValidationError
from odoo.tests import Form, TransactionCase, tagged

from odoo.addons.minigate_vat_lookup.models.res_partner import normalize_vn_vat
from odoo.addons.minigate_vat_lookup.models.vat_sources import memory

PATCH_GET = 'odoo.addons.minigate_vat_lookup.models.vat_sources.requests.get'
ANSWER = {'code': '00', 'data': {'id': '0100000099', 'name': 'CÔNG TY TNHH THỬ MST',
                                 'address': '1 Đường Thử, Hà Nội', 'status': 'NNT đang hoạt động'}}


class _Response:
    ok = True
    status_code = 200

    def __init__(self, data, text=None, status=200):
        self._data = data
        self.status_code = status
        self.ok = status < 400
        self.text = text if text is not None else json.dumps(data)
        self.content = self.text.encode()

    def json(self):
        if self._data is None:
            raise ValueError('no json')
        return self._data


@tagged('post_install', '-at_install')
class TestVnVatLookup(TransactionCase):

    def setUp(self):
        super().setUp()
        memory.clear()      # kept by the process, not rolled back between tests
        # these tests use the old VietQR service (no key); it is switched off when the app is installed
        self.env['minigate.vat.lookup.source'].search([('code', '=', 'vn_vietqr')]).enabled = True

    def test_normalize(self):
        self.assertEqual(normalize_vn_vat('VN 0319717320'), '0319717320')
        self.assertEqual(normalize_vn_vat('0319717320 - 001'), '0319717320-001')
        self.assertEqual(normalize_vn_vat('BE0477472701'), '')
        self.assertEqual(normalize_vn_vat('12345'), '')

    def test_lookup_and_fill(self):
        with patch(PATCH_GET, return_value=_Response(ANSWER)):
            partner = self.env['res.partner'].create({'name': 'tmp', 'is_company': True, 'vat': '0100000099'})
            partner.action_vn_vat_lookup()
        self.assertEqual(partner.name, 'CÔNG TY TNHH THỬ MST')
        self.assertEqual(partner.street, '1 Đường Thử')
        self.assertEqual(partner.state_id.name, 'Hà Nội')
        self.assertEqual(partner.vn_vat_status, 'NNT đang hoạt động')
        self.assertEqual(partner.country_id, self.env.ref('base.vn'))

    def test_province_split(self):
        vietnam = self.env.ref('base.vn')
        answer = {'code': '00', 'data': {'name': 'CÔNG TY THỬ TỈNH', 'status': 'NNT đang hoạt động',
                                         'address': '56/7 Đường Thử, Phường Trung Mỹ Tây, Thành phố Hồ Chí Minh'}}
        with patch(PATCH_GET, return_value=_Response(answer)):
            partner = self.env['res.partner'].create({'name': 'tmp', 'is_company': True, 'vat': '0100000097'})
            partner.action_vn_vat_lookup()
        self.assertEqual(partner.street, '56/7 Đường Thử, Phường Trung Mỹ Tây')
        self.assertEqual(partner.state_id.country_id, vietnam)
        self.assertIn('Hồ Chí Minh', partner.state_id.name)
        self.assertEqual(self.env['res.partner']._vn_split_province('1 A, TP.Hồ Chí Minh', vietnam)[1], partner.state_id)
        # Unknown last part: keep the full address, no state
        street, state = self.env['res.partner']._vn_split_province('1 Đường A, Nơi Không Có', vietnam)
        self.assertEqual(street, '1 Đường A, Nơi Không Có')
        self.assertFalse(state)

    def test_not_found(self):
        with patch(PATCH_GET, return_value=_Response({'code': '52', 'data': None})):
            self.assertIsNone(self.env['res.partner'].vn_vat_lookup('0100000099'))

    def test_onchange_autofill(self):
        with patch(PATCH_GET, return_value=_Response(ANSWER)):
            form = Form(self.env['res.partner'])
            form.vat = '0100000099'
            self.assertEqual(form.name, 'CÔNG TY TNHH THỬ MST')
            partner = form.save()   # Odoo 20 has no is_company box in the form: check the saved contact
        self.assertTrue(partner.is_company)
        # status and date are read-only but filled by the lookup: they must be kept on save
        self.assertTrue(partner.vn_vat_status)
        self.assertTrue(partner.vn_vat_checked_on)

    def test_block_duplicate(self):
        Partner = self.env['res.partner']
        company = Partner.create({'name': 'A', 'is_company': True, 'vat': '0100000098'})
        with self.assertRaises(ValidationError):
            Partner.create({'name': 'B', 'is_company': True, 'vat': 'VN0100000098'})
        # Child contacts carry the company tax code: not a duplicate
        Partner.create({'name': 'Employee A', 'parent_id': company.id})
        # A branch (-001) is a different tax code
        Partner.create({'name': 'A branch', 'is_company': True, 'vat': '0100000098-001'})

    def test_lookup_button_errors(self):
        partner = self.env['res.partner'].create({'name': 'X', 'is_company': True, 'vat': 'US12-3456789'})
        with self.assertRaises(UserError):
            partner.action_vn_vat_lookup()   # country not supported
        partner.vat = '0100000096'
        with patch(PATCH_GET, return_value=_Response({'code': '52', 'data': None})), self.assertRaises(UserError):
            partner.action_vn_vat_lookup()   # service has no data

    def test_onchange_warns_existing_tax_code(self):
        self.env['res.partner'].create({'name': 'Existing', 'is_company': True, 'vat': '0100000095'})
        partner = self.env['res.partner'].new({'vat': '0100000095'})
        with patch(PATCH_GET) as get:
            result = partner._onchange_vn_vat_lookup()
            get.assert_not_called()   # no lookup when the code already exists
        self.assertIn('Existing', result['warning']['message'])

    def test_warn_duplicate_email_phone(self):
        self.env['res.partner'].create({'name': 'Anna Mau', 'email': 'anna@mau.example', 'phone': '+84 28 3000 0101'})
        by_email = self.env['res.partner'].new({'name': 'New', 'email': 'ANNA@mau.example'})._onchange_vn_duplicate_contact()
        self.assertIn('Anna Mau', by_email['warning']['message'])
        by_phone = self.env['res.partner'].new({'name': 'New', 'phone': '+84 28 3000 0101'})._onchange_vn_duplicate_contact()
        self.assertIn('Anna Mau', by_phone['warning']['message'])
        self.assertFalse(self.env['res.partner'].new({'name': 'New', 'email': 'other@mau.example'})._onchange_vn_duplicate_contact())

    def test_guide_menu(self):
        action = self.env.ref('minigate_vat_lookup.action_guide')
        self.assertEqual(action.tag, 'minigate_vat_lookup.guide')
        self.assertEqual(self.env.ref('minigate_vat_lookup.menu_guide').action, action)
