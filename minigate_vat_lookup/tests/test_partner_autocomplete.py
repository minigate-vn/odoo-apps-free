# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
"""Odoo's own Partner Autocomplete must not take over the Tax ID box (no network).

The first tests simulate that app, so they run without it. The last ones need it installed.
"""
from unittest.mock import patch

from lxml import etree

from odoo.tests import Form, TransactionCase, tagged

from odoo.addons.minigate_vat_lookup.models.vat_sources import memory

from .test_countries import MOD, VIES
from .test_vat_lookup import _Response

WIDGET = 'field_partner_autocomplete'
FORMS = ('base.view_partner_form', 'base.view_partner_simple_form')


@tagged('post_install', '-at_install')
class TestPartnerAutocomplete(TransactionCase):

    def setUp(self):
        super().setUp()
        self.Partner = self.env['res.partner']
        self.installed = self.env['ir.module.module']._get('partner_autocomplete').state == 'installed'
        memory.clear()
        self.addCleanup(memory.clear)

    def _widgets(self, form, name):
        arch = etree.fromstring(self.Partner.get_view(self.env.ref(form).id, 'form')['arch'])
        return {node.get('widget') for node in arch.xpath("//field[@name='%s']" % name)}

    def _simulate(self):
        """Same change as Partner Autocomplete, placed last: as if it had been installed after this app."""
        partner_class = self.env.registry['res.partner']
        origin = partner_class._get_view

        def _get_view(records, view_id=None, view_type='form', **options):
            arch, view = origin(records, view_id, view_type, **options)
            for node in arch.xpath("//field[@name='name' or @name='vat']"):
                node.set('widget', WIDGET)
            return arch, view

        def _get_view_cache_key(records, view_id=None, view_type='form', **options):
            return ('simulated', id(patchers), view_id, view_type, *sorted(options.items()))    # never a normal view

        patchers = [patch.object(partner_class, '_get_view', _get_view),
                    patch.object(partner_class, '_get_view_cache_key', _get_view_cache_key)]
        for patcher in patchers:
            patcher.start()
            self.addCleanup(patcher.stop)

    def test_tax_id_box_is_plain(self):
        self._simulate()
        for form in FORMS:
            self.assertNotIn(WIDGET, self._widgets(form, 'vat'), form)
            self.assertIn(WIDGET, self._widgets(form, 'name'), form)

    def test_register_answer_is_kept_and_not_saved(self):
        self._simulate()
        self._check_form()

    def test_with_partner_autocomplete_installed(self):
        if not self.installed:
            self.skipTest("partner_autocomplete is not installed")
        for form in FORMS:
            self.assertNotIn(WIDGET, self._widgets(form, 'vat'), form)
            self.assertIn(WIDGET, self._widgets(form, 'name'), form)
        self._check_form()

    def _check_form(self):
        before = self.Partner.with_context(active_test=False).search_count([])
        with patch(MOD + '.get', return_value=_Response(VIES)) as register, \
                patch.object(self.env.registry['res.partner'], 'create', side_effect=AssertionError("saved")):
            form = Form(self.Partner, view='base.view_partner_form')
            form.vat = 'BE0477472701'
        self.assertEqual(register.call_count, 1)
        self.assertEqual(form.name, 'SA ODOO')
        self.assertEqual(self.Partner.with_context(active_test=False).search_count([]), before)
        form.save()
        self.assertEqual(self.Partner.search([('mg_vat_key', '=', 'BE:0477472701')]).name, 'SA ODOO')
