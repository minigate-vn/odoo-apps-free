# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
"""Slow services and remembered answers (no network)."""
import threading
import time
from unittest.mock import patch

import requests

from odoo.exceptions import UserError
from odoo.tests import Form, TransactionCase, tagged

from odoo.addons.minigate_vat_lookup.models import vat_sources
from odoo.addons.minigate_vat_lookup.models.vat_sources import AnswerMemory, LookupFailed, memory

from .test_countries import CASSO, MOD, VIES
from .test_vat_lookup import ANSWER, _Response

SOURCES_PATH = 'odoo.addons.minigate_vat_lookup.models.vat_sources'
LOGGER = 'odoo.addons.minigate_vat_lookup.models.res_partner'
UNKNOWN = {'isValid': False, 'userError': 'INVALID'}
VAT = 'BE0477472701'


@tagged('post_install', '-at_install')
class TestSpeed(TransactionCase):

    def setUp(self):
        super().setUp()
        self.Partner = self.env['res.partner']
        self.Source = self.env['minigate.vat.lookup.source']
        memory.clear()
        vat_sources._token_cache.clear()
        self.addCleanup(memory.clear)
        self.addCleanup(vat_sources._token_cache.clear)
        self.release = threading.Event()        # ends the calls that «hang»
        self.addCleanup(self._end_threads)

    def _end_threads(self):
        self.release.set()
        for thread in threading.enumerate():
            if thread.name == 'vat_lookup':
                thread.join(5)

    def _hang(self, url, **kw):
        """A service that ignores the timeout of requests (slow name resolution, one byte at a time...)."""
        self.release.wait(5)
        raise requests.ConnectionError('late')

    def _auto(self, vat=VAT, company=None):
        return self.Partner.with_company(company)._mg_vat_ask(vat, automatic=True)

    def _casso(self, **values):
        self.Source.search([('code', '=', 'vn_casso')]).write({'key1': 'app', 'key2': 'secret', **values})

    # ------------------------------------------------------------------ time
    def test_limits(self):
        self.assertEqual((vat_sources.AUTO_TIMEOUT, vat_sources.TIMEOUT), (4, 10))

    def test_typing_stops_in_time_and_form_goes_on(self):
        with patch(SOURCES_PATH + '.AUTO_TIMEOUT', 0.3), patch(MOD + '.get', side_effect=self._hang), \
                self.assertLogs(LOGGER, 'WARNING'):
            partner = self.Partner.new({'vat': VAT})
            start = time.monotonic()
            action = partner._onchange_vn_vat_lookup()
            spent = time.monotonic() - start
        self.assertLess(spent, 2)
        self.assertEqual(action['warning']['type'], 'notification')
        self.assertFalse(partner.name)

    def test_form_saves_after_slow_lookup(self):
        with patch(SOURCES_PATH + '.AUTO_TIMEOUT', 0.3), patch(MOD + '.get', side_effect=self._hang), \
                self.assertLogs(level='WARNING'):
            form = Form(self.Partner)
            form.vat = VAT
            form.name = 'Typed by hand'
            partner = form.save()
        self.assertEqual((partner.name, partner.vat), ('Typed by hand', VAT))
        # the button then asks again and fills in
        with patch(MOD + '.get', return_value=_Response(VIES)):
            partner.action_vn_vat_lookup()
        self.assertEqual(partner.name, 'SA ODOO')

    def test_time_is_shared_by_token_and_sources(self):
        """Token, lookup and second source share one limit; each request gets only what is left."""
        self._casso()
        self.Source.search([('code', '=', 'vn_vietqr')]).enabled = True
        timeouts = []

        def slow_token(url, timeout, **kw):
            timeouts.append(timeout)
            time.sleep(0.4)
            return _Response({'access_token': 'tok-casso', 'expires_in': 900})

        def slow_get(url, timeout, **kw):
            timeouts.append(timeout)
            time.sleep(min(timeout, 0.4))
            raise requests.Timeout('slow')

        with patch(SOURCES_PATH + '.AUTO_TIMEOUT', 1), patch(MOD + '.post', side_effect=slow_token), \
                patch(MOD + '.get', side_effect=slow_get), self.assertLogs(LOGGER, 'WARNING'):
            start = time.monotonic()
            result, failed = self._auto('0100000094')
            spent = time.monotonic() - start
        self.assertEqual((result, failed), (None, True))
        self.assertLess(spent, 1.6)
        self.assertEqual(len(timeouts), 3)      # token, Casso, VietQR
        self.assertTrue(1 >= timeouts[0] > timeouts[1] > timeouts[2] > 0)

    def test_second_source_used_when_first_fails_quickly(self):
        self._casso()
        self.Source.search([('code', '=', 'vn_vietqr')]).enabled = True
        with patch(MOD + '.post', side_effect=requests.ConnectionError('refused')), \
                patch(MOD + '.get', return_value=_Response(ANSWER)), self.assertLogs(LOGGER, 'WARNING'):
            result, failed = self._auto('0100000099')
        self.assertEqual((result['name'], failed), (ANSWER['data']['name'], False))

    def test_button_keeps_ten_seconds_per_call(self):
        self._casso()
        with patch(MOD + '.post', return_value=_Response({'access_token': 't', 'expires_in': 900})) as post, \
                patch(MOD + '.get', return_value=_Response(CASSO)) as get:
            self.Partner.mg_vat_lookup('0100000094')
        self.assertEqual((post.call_args.kwargs['timeout'], get.call_args.kwargs['timeout']), (10, 10))

    def test_unexpected_error_is_not_hidden(self):
        with patch(MOD + '.get', side_effect=RuntimeError('bug')), self.assertRaises(RuntimeError):
            self._auto()

    def test_no_warning_when_number_unknown_or_no_source(self):
        with patch(MOD + '.get', return_value=_Response(UNKNOWN)):
            self.assertFalse(self.Partner.new({'vat': 'BE0999999999'})._onchange_vn_vat_lookup())
        # Vietnam without a key: nothing is asked
        self.assertFalse(self.Partner.new({'vat': '0100000094'})._onchange_vn_vat_lookup())

    def test_key_stays_out_of_the_log(self):
        self.Source.search([('code', '=', 'jp_nta')]).key1 = 'MYSECRETID'
        error = requests.ConnectionError('Max retries exceeded with url: /4/num?id=MYSECRETID')
        with patch(MOD + '.get', side_effect=error), self.assertLogs(LOGGER, 'WARNING') as logs:
            self.assertIsNone(self.Partner.mg_vat_lookup('JP1180301018771'))
        self.assertNotIn('MYSECRETID', ''.join(logs.output))

    # ---------------------------------------------------------------- memory
    def test_answer_remembered_24_hours(self):
        with patch(MOD + '.get', return_value=_Response(VIES)) as get:
            first = self._auto()[0]
            now = memory.clock()
            first['name'] = 'changed by the caller'
            second = self._auto()[0]
            self.assertEqual(get.call_count, 1)
            self.assertEqual(second['name'], 'SA ODOO')         # a copy is returned
            second['name'] = 'changed again'
            self.assertEqual(self._auto()[0]['name'], 'SA ODOO')
            with patch.object(memory, 'clock', lambda: now + 24 * 3600 - 60):
                self._auto()
            self.assertEqual(get.call_count, 1)
            with patch.object(memory, 'clock', lambda: now + 24 * 3600 + 1):
                self._auto()
            self.assertEqual(get.call_count, 2)

    def test_unknown_remembered_10_minutes(self):
        with patch(MOD + '.get', return_value=_Response(UNKNOWN)) as get:
            self.assertEqual(self._auto(), (None, False))
            now = memory.clock()
            self.assertEqual(self._auto(), (None, False))
            with patch.object(memory, 'clock', lambda: now + 9 * 60):
                self._auto()
            self.assertEqual(get.call_count, 1)
            with patch.object(memory, 'clock', lambda: now + 10 * 60 + 1):
                self._auto()
            self.assertEqual(get.call_count, 2)

    def test_failures_not_remembered(self):
        with patch(MOD + '.get', side_effect=requests.Timeout('slow')), self.assertLogs(LOGGER, 'WARNING'):
            self.assertEqual(self._auto(), (None, True))
        with patch(MOD + '.get', return_value=_Response({}, status=500)), self.assertLogs(LOGGER, 'WARNING'):
            self.assertEqual(self._auto(), (None, True))
        with patch(MOD + '.get', return_value=_Response(VIES)):
            self.assertEqual(self._auto()[0]['name'], 'SA ODOO')

    def test_button_asks_again_and_refreshes(self):
        renamed = dict(VIES, name='NEW NAME SA')
        with patch(MOD + '.get', return_value=_Response(VIES)):
            self._auto()
        partner = self.Partner.create({'name': 'tmp', 'vat': VAT})
        with patch(MOD + '.get', return_value=_Response(renamed)) as get:
            partner.action_vn_vat_lookup()
            self.assertEqual(get.call_count, 1)
            self.assertEqual(self._auto()[0]['name'], 'NEW NAME SA')    # typing now uses the fresh answer
            self.assertEqual(get.call_count, 1)
        self.assertEqual(partner.name, 'NEW NAME SA')
        # the service is down: the button says so, it does not show the remembered answer as fresh
        with patch(MOD + '.get', side_effect=requests.Timeout('slow')), self.assertLogs(LOGGER, 'WARNING'), \
                self.assertRaises(UserError):
            partner.action_vn_vat_lookup()

    def test_checked_on_is_when_the_service_answered(self):
        with patch(MOD + '.get', return_value=_Response(VIES)):
            answered = self._auto()[0]['checked_on']
            with patch('odoo.fields.Datetime.now', side_effect=AssertionError('no new date expected')):
                values = self.Partner._vn_vat_values(self._auto()[0], overwrite=False)
        self.assertEqual(values['vn_vat_checked_on'], answered)

    def test_memory_split_by_company_and_keys(self):
        other = self.env['res.company'].create({'name': 'Other company'})
        self._casso()
        with patch(MOD + '.post', return_value=_Response({'access_token': 't', 'expires_in': 900})) as post, \
                patch(MOD + '.get', return_value=_Response(CASSO)) as get:
            self._auto('0100000094')
            self._auto('0100000094')
            self.assertEqual((post.call_count, get.call_count), (1, 1))
            self._auto('0100000094', other)
            self.assertEqual(get.call_count, 2)
            # another secret with the same app id: new token, new lookup
            self._casso(key2='other secret')
            self._auto('0100000094')
            self.assertEqual((post.call_count, get.call_count), (2, 3))
            # source switched off: its remembered answer is not used any more
            self._casso(enabled=False)
            self.assertEqual(self._auto('0100000094'), (None, False))
            self.assertEqual(get.call_count, 3)

    def test_memory_split_by_database(self):
        with patch(MOD + '.get', return_value=_Response(VIES)) as get:
            self._auto()
            (key,) = memory._items
            self.assertEqual(key[:2], (self.env.cr.dbname, self.env.company.id))
            memory._items[('other_db',) + key[1:]] = memory._items.pop(key)     # as if another database had asked
            self._auto()
            self.assertEqual(get.call_count, 2)

    def test_no_key_in_memory(self):
        self._casso(key1='MYAPPID', key2='MYSECRET')
        with patch(MOD + '.post', return_value=_Response({'access_token': 't', 'expires_in': 900})), \
                patch(MOD + '.get', return_value=_Response(CASSO)):
            self._auto('0100000094')
        kept = repr(memory._items) + repr(vat_sources._token_cache)
        self.assertNotIn('MYAPPID', kept)
        self.assertNotIn('MYSECRET', kept)

    def test_memory_has_a_limit(self):
        small = AnswerMemory()
        small.MAX_ITEMS = 3
        for i in range(5):
            small.put(i, {'name': str(i)})
        self.assertEqual([small.get(i)[0] for i in range(5)], [False, False, True, True, True])

    def test_late_start_fails_without_a_call(self):
        with patch(MOD + '.get', side_effect=AssertionError('no call expected')), self.assertRaises(LookupFailed):
            vat_sources.ask_source('eu_vies', 'BE', '0477472701', {}, time.monotonic() - 1)
