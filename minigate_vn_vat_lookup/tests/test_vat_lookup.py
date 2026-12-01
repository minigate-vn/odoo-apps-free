# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
from unittest.mock import patch

from odoo.exceptions import ValidationError
from odoo.tests import Form, TransactionCase, tagged

from odoo.addons.minigate_vn_vat_lookup.models.res_partner import normalize_vn_vat

PATCH_GET = 'odoo.addons.minigate_vn_vat_lookup.models.res_partner.requests.get'
ANSWER = {'code': '00', 'data': {'id': '0100000099', 'name': 'CÔNG TY TNHH THỬ MST',
                                 'address': '1 Đường Thử, Hà Nội', 'status': 'NNT đang hoạt động'}}


class _Response:
    ok = True

    def __init__(self, data):
        self._data = data

    def json(self):
        return self._data


@tagged('post_install', '-at_install')
class TestVnVatLookup(TransactionCase):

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
            self.assertTrue(form.is_company)

    def test_block_duplicate(self):
        Partner = self.env['res.partner']
        company = Partner.create({'name': 'A', 'is_company': True, 'vat': '0100000098'})
        with self.assertRaises(ValidationError):
            Partner.create({'name': 'B', 'is_company': True, 'vat': 'VN0100000098'})
        # Child contacts carry the company tax code: not a duplicate
        Partner.create({'name': 'Employee A', 'parent_id': company.id})
        # A branch (-001) is a different tax code
        Partner.create({'name': 'A branch', 'is_company': True, 'vat': '0100000098-001'})
