# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
from odoo import _, api, fields, models
from odoo.exceptions import UserError

from .vat_sources import SOURCES, LookupFailed


class VatLookupSource(models.Model):
    """One official register per line: which countries it covers, what it fills in, and the
    customer's own key when the register asks for one. MINIGATE ships no key."""
    _name = 'minigate.vat.lookup.source'
    _description = 'Tax ID Lookup Source'
    _order = 'sequence, id'

    sequence = fields.Integer(default=10)
    name = fields.Char('Register', required=True, translate=True)
    code = fields.Char(required=True, readonly=True)
    countries = fields.Char('Countries', translate=True, readonly=True)
    active = fields.Boolean(default=True)
    enabled = fields.Boolean('Use', default=True)
    fills_name = fields.Boolean('Fills Name', readonly=True)
    fills_address = fields.Boolean('Fills Address', readonly=True)
    needs_key = fields.Boolean('Needs Your Own Key', readonly=True)
    key1_label = fields.Char(readonly=True)
    key2_label = fields.Char(readonly=True)
    key1 = fields.Char('Key 1', groups='minigate_vat_lookup.group_vat_source_manager')
    key2 = fields.Char('Key 2', groups='minigate_vat_lookup.group_vat_source_manager')
    url = fields.Char('Address', groups='minigate_vat_lookup.group_vat_source_manager',
                      help="Only for sources whose address can change. Leave empty to use the default.")
    note = fields.Text(translate=True, readonly=True)
    attribution = fields.Text(
        'Required Credit', readonly=True,
        help="Sentence the register's licence or terms ask you to show wherever its data is used, word for word.")
    test_number = fields.Char('Test Number', help="A public tax ID used by the Test button.")

    @api.model
    def _mg_switch_off_unconfirmed(self):
        """Sources whose terms are not confirmed start switched off: the old VietQR service (legacy, may stop at
        any time) and the Swiss UID register (terms of use of the web service not found). Run once, at
        install; an administrator may switch them on afterwards."""
        self.with_context(active_test=False).search([('code', 'in', ('vn_vietqr', 'ch_uid'))]).write({'enabled': False})

    def _keys(self):
        self.ensure_one()
        rec = self.sudo()  # keys are hidden from staff (field groups); the lookup of any user still needs them
        return {'key1': rec.key1, 'key2': rec.key2, 'url': rec.url}

    def _ready(self):
        """Enabled, and has its key when it needs one."""
        self.ensure_one()
        return self.enabled and (not self.needs_key or bool(self.sudo().key1))  # sudo: only checks that a key exists, never returns it

    def action_test(self):
        self.ensure_one()
        number = (self.test_number or '').strip()
        if not number:
            raise UserError(_("Fill in a test number first."))
        prefix, number = self.env['res.partner']._mg_split_vat(number)
        func, prefixes = SOURCES[self.code]
        if not number or prefix not in prefixes:
            raise UserError(_("The test number does not belong to this source."))
        try:
            kwargs = {'prefix': prefix} if self.code == 'eu_vies' else {}
            result = func(number, self._keys(), **kwargs)
        except LookupFailed as error:
            raise UserError(_("The source did not answer: %s", error)) from error
        if not result:
            raise UserError(_("The source answered, but does not know this number."))
        return {'type': 'ir.actions.client', 'tag': 'display_notification', 'params': {
            'type': 'success', 'title': _("It works"),
            'message': ' · '.join(x for x in (result.get('name'), result.get('street'), result.get('city'), result.get('status')) if x)}}
