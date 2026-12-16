# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
"""Each register with a simulated answer (no network)."""
from unittest.mock import patch

from odoo.exceptions import AccessError, UserError, ValidationError
from odoo.tests import TransactionCase, tagged

from odoo.addons.minigate_vat_lookup.models.vat_sources import duplicate_key, memory, split_tax_id

from .test_vat_lookup import _Response

MOD = 'odoo.addons.minigate_vat_lookup.models.vat_sources.requests'

VIES = {'isValid': True, 'userError': 'VALID', 'name': 'SA ODOO', 'address': 'Chaussée de Namur 40\n1367 Ramillies'}
BRREG = {'navn': 'EQUINOR ASA', 'forretningsadresse': {'adresse': ['Forusbeen 50'], 'postnummer': '4035', 'poststed': 'STAVANGER'}}
UID = ('<s:Envelope><s:Body><GetByUIDResponse><GetByUIDResult><organisationName xmlns="x">Nestlé S.A.</organisationName>'
       '<street>Avenue Nestlé</street><houseNumber>55</houseNumber><town>Vevey</town><swissZipCode>1800</swissZipCode>'
       '<cantonAbbreviation>VD</cantonAbbreviation></GetByUIDResult></GetByUIDResponse></s:Body></s:Envelope>')
GCIS = [{'Business_Accounting_NO': '22099131', 'Company_Name': '台灣積體電路製造股份有限公司',
         'Company_Location': '新竹科學園區新竹市力行六路8號', 'Company_Status_Desc': '核准設立', 'Responsible_Name': 'X'}]
NTA = ('<?xml version="1.0" encoding="UTF-8"?><corporations><count>1</count><corporation><corporateNumber>1180301018771</corporateNumber>'
       '<name>トヨタ自動車株式会社</name><prefectureName>愛知県</prefectureName><cityName>豊田市</cityName>'
       '<streetNumber>トヨタ町１番地</streetNumber><postCode>4710826</postCode><closeDate></closeDate></corporation></corporations>')
ABR = 'c({"Abn":"33051775556","AbnStatus":"Active","EntityName":"TELSTRA LIMITED","AddressState":"VIC","AddressPostcode":"3000","Message":""})'
HMRC = {'target': {'name': 'EXAMPLE LTD', 'vatNumber': '100000034',
                   'address': {'line1': '1 High Street', 'line3': 'London', 'postcode': 'SW1A 1AA', 'countryCode': 'GB'}}}
CASSO = {'code': '00', 'data': {'taxCode': '0100000094', 'name': 'CÔNG TY CASSO THỬ', 'address': '2 Đường Thử, Hà Nội',
                                'status': 'NNT đang hoạt động'}}


def fake_get(url, **kw):
    if 'vies' in url:
        return _Response(VIES if '0477472701' in url else {'isValid': False, 'userError': 'INVALID'})
    if 'brreg' in url:
        return _Response(BRREG) if '923609016' in url else _Response({}, status=404)
    if 'gcis' in url:
        return _Response(GCIS)
    if 'houjin' in url:
        return _Response(None, text=NTA)
    if 'abr.business' in url:
        return _Response(None, text=ABR)
    if 'hmrc' in url:
        assert kw['headers']['Authorization'] == 'Bearer tok-hmrc'
        return _Response(HMRC)
    if 'casso' in url:
        assert kw['headers']['Authorization'] == 'Bearer tok-casso'
        return _Response(CASSO)
    raise AssertionError('unexpected url ' + url)


def fake_post(url, **kw):
    if 'uid-wse' in url:
        return _Response(None, text=UID)
    if 'hmrc' in url:
        return _Response({'access_token': 'tok-hmrc', 'expires_in': 3600})
    if 'casso' in url:
        return _Response({'access_token': 'tok-casso', 'expires_in': 900})
    raise AssertionError('unexpected url ' + url)


@tagged('post_install', '-at_install')
class TestCountries(TransactionCase):

    def setUp(self):
        super().setUp()
        memory.clear()      # kept by the process, not rolled back between tests
        self.Partner = self.env['res.partner']
        self.Source = self.env['minigate.vat.lookup.source']

    def _lookup(self, vat, country=None, keys=None):
        for code, values in (keys or {}).items():
            self.Source.search([('code', '=', code)]).write(values)
        with patch(MOD + '.get', side_effect=fake_get), patch(MOD + '.post', side_effect=fake_post):
            partner = self.Partner.create({'name': 'tmp', 'is_company': True, 'vat': vat,
                                           'country_id': self.env.ref(country).id if country else False})
            partner.action_vn_vat_lookup()
        return partner

    def test_split(self):
        self.assertEqual(split_tax_id('BE 0477.472.701'), ('BE', '0477472701'))
        self.assertEqual(split_tax_id('CHE-116.281.710 MWST'), ('CH', '116281710'))
        self.assertEqual(split_tax_id('923 609 016', 'NO'), ('NO', '923609016'))
        self.assertEqual(split_tax_id('EL094014201'), ('EL', '094014201'))
        self.assertEqual(split_tax_id('094014201', 'GR'), ('EL', '094014201'))
        self.assertEqual(split_tax_id('T1180301018771', 'JP'), ('JP', '1180301018771'))
        self.assertEqual(split_tax_id('0319717320'), ('VN', '0319717320'))
        self.assertEqual(split_tax_id('12345', 'NO'), ('', ''))
        self.assertEqual(split_tax_id('US123456789'), ('', ''))
        self.assertEqual(duplicate_key('XI', '100000034'), duplicate_key('GB', '100000034'))

    def test_eu_vies(self):
        p = self._lookup('BE0477472701')
        self.assertEqual((p.name, p.street, p.zip, p.city, p.country_id.code), ('SA ODOO', 'Chaussée de Namur 40', '1367', 'Ramillies', 'BE'))
        self.assertIn('VIES', p.vn_vat_status)

    def test_eu_valid_without_name(self):
        answer = {'isValid': True, 'userError': 'VALID', 'name': '---', 'address': '---'}
        with patch(MOD + '.get', return_value=_Response(answer)):
            p = self.Partner.create({'name': 'Muster GmbH', 'is_company': True, 'vat': 'DE811569869'})
            p.action_vn_vat_lookup()
        self.assertEqual(p.name, 'Muster GmbH')      # kept: Germany does not share names
        self.assertIn('VIES', p.vn_vat_status)
        self.assertEqual(p.country_id.code, 'DE')

    def test_eu_invalid(self):
        with self.assertRaises(UserError):
            self._lookup('BE0999999999')

    def test_norway(self):
        p = self._lookup('NO923609016')
        self.assertEqual((p.name, p.street, p.zip, p.city, p.country_id.code), ('EQUINOR ASA', 'Forusbeen 50', '4035', 'Stavanger', 'NO'))

    def test_switzerland(self):
        self.Source.search([('code', '=', 'ch_uid')]).enabled = True      # off when installed
        p = self._lookup('CHE-116.281.710 MWST')
        self.assertEqual((p.name, p.street, p.zip, p.city, p.country_id.code), ('Nestlé S.A.', 'Avenue Nestlé 55', '1800', 'Vevey', 'CH'))

    def test_taiwan_no_personal_data(self):
        p = self._lookup('22099131', 'base.tw')
        self.assertEqual(p.name, '台灣積體電路製造股份有限公司')
        self.assertEqual(p.country_id.code, 'TW')
        self.assertNotIn('X', p.street or '')     # the representative's name is never copied

    def test_key_needed(self):
        # Japan without its application ID: no request, clear message
        with patch(MOD + '.get', side_effect=AssertionError('no call expected')), self.assertRaises(UserError):
            p = self.Partner.create({'name': 'tmp', 'vat': '1180301018771', 'country_id': self.env.ref('base.jp').id})
            p.action_vn_vat_lookup()

    def test_japan_with_key(self):
        p = self._lookup('1180301018771', 'base.jp', {'jp_nta': {'key1': 'APPID'}})
        self.assertEqual((p.name, p.zip, p.country_id.code), ('トヨタ自動車株式会社', '471-0826', 'JP'))

    def test_australia_with_key(self):
        p = self._lookup('33051775556', 'base.au', {'au_abr': {'key1': 'GUID'}})
        self.assertEqual((p.name, p.zip, p.country_id.code), ('TELSTRA LIMITED', '3000', 'AU'))

    def test_uk_with_key(self):
        p = self._lookup('GB100000034', None, {'gb_hmrc': {'key1': 'id', 'key2': 'secret'}})
        self.assertEqual((p.name, p.street, p.zip, p.country_id.code), ('EXAMPLE LTD', '1 High Street', 'SW1A 1AA', 'GB'))

    def test_vietnam_casso_first(self):
        p = self._lookup('0100000094', None, {'vn_casso': {'key1': 'app', 'key2': 'secret'}})
        self.assertEqual(p.name, 'CÔNG TY CASSO THỬ')
        self.assertEqual(p.state_id.name, 'Hà Nội')

    def test_disabled_source(self):
        self.Source.search([('code', '=', 'eu_vies')]).enabled = False
        with patch(MOD + '.get', side_effect=AssertionError('no call expected')):
            self.assertIsNone(self.Partner.mg_vat_lookup('BE0477472701'))

    def test_duplicates_by_country(self):
        self.Partner.create({'name': 'UK Ltd', 'is_company': True, 'vat': 'GB100000034'})
        with self.assertRaises(ValidationError):
            self.Partner.create({'name': 'NI Ltd', 'is_company': True, 'vat': 'XI100000034'})
        # same digits, other country: not a duplicate
        self.Partner.create({'name': 'US Inc', 'is_company': True, 'vat': '100000034', 'country_id': self.env.ref('base.us').id})

    def test_source_test_button(self):
        source = self.Source.search([('code', '=', 'no_brreg')])
        with patch(MOD + '.get', side_effect=fake_get):
            action = source.action_test()
        self.assertIn('EQUINOR', action['params']['message'])

    def test_unconfirmed_sources_start_off(self):
        sources = {s.code: s for s in self.Source.with_context(active_test=False).search([])}
        self.assertFalse(sources['vn_vietqr'].enabled)
        self.assertFalse(sources['ch_uid'].enabled)
        self.assertIn('legacy', sources['vn_vietqr'].name)
        self.assertTrue(sources['eu_vies'].enabled and sources['no_brreg'].enabled)
        with patch(MOD + '.get', side_effect=AssertionError('no call expected')), \
                patch(MOD + '.post', side_effect=AssertionError('no call expected')):
            self.assertIsNone(self.Partner.mg_vat_lookup('CHE-116.281.710 MWST'))

    def test_required_credits(self):
        credit = {s.code: s.attribution or '' for s in self.Source.search([])}
        self.assertIn('Norwegian licence for Open Government data (NLOD) distributed by', credit['no_brreg'])
        self.assertIn('政府資料開放授權條款', credit['tw_gcis'])
        self.assertIn('https://data.gov.tw/license', credit['tw_gcis'])
        self.assertIn('このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、'
                      'サービスの内容は国税庁によって保証されたものではない', credit['jp_nta'])

    def test_personal_numbers_are_never_looked_up(self):
        self.Source.search([('code', '=', 'vn_casso')]).write({'key1': 'app', 'key2': 'secret'})
        with patch(MOD + '.get', side_effect=AssertionError('no call expected')), \
                patch(MOD + '.post', side_effect=AssertionError('no call expected')):
            self.assertIsNone(self.Partner.mg_vat_lookup('001085012345'))
            self.assertIsNone(self.Partner.mg_vat_lookup('VN 001 085 012 345'))
            partner = self.Partner.create({'name': 'Hộ kinh doanh', 'vat': '001085012345',
                                           'country_id': self.env.ref('base.vn').id})
            with self.assertRaises(UserError) as error:
                partner.action_vn_vat_lookup()
        self.assertIn('12-digit', str(error.exception))
        self.assertEqual(partner.name, 'Hộ kinh doanh')

    def test_access(self):
        user = self.env['res.users'].create({'name': 'Sales', 'login': 'mg_sales_vat', 'email': 's@x.example'})
        self.assertFalse(self.Source.with_user(user).has_access('read') if hasattr(self.Source, 'has_access')
                         else self.Source.with_user(user).check_access_rights('read', raise_exception=False))
        # a user given the manager right may read and change the sources, not delete them
        user.write({'groups_id' if 'groups_id' in user._fields else 'group_ids':
                    [(4, self.env.ref('minigate_vat_lookup.group_vat_source_manager').id)]})
        sources = self.Source.with_user(user).search([])
        self.assertTrue(sources)
        sources[:1].write({'key1': 'K'})
        with self.assertRaises(AccessError):
            sources[:1].unlink()
        # administrators have it automatically
        self.assertTrue(self.env.ref('base.user_admin').has_group('minigate_vat_lookup.group_vat_source_manager'))
