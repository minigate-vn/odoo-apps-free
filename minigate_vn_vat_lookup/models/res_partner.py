# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
import logging
import re
import unicodedata

import requests

from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError

_logger = logging.getLogger(__name__)

RE_VN_VAT = re.compile(r'^[0-9]{10}(-[0-9]{3})?$')
# Public business registry lookup (VietQR). Can be changed in System Parameters.
DEFAULT_LOOKUP_URL = 'https://api.vietqr.io/v2/business/{vat}'
PARAM_LOOKUP_URL = 'minigate_vn_vat_lookup.url'


def normalize_vn_vat(vat):
    """'VN 0319717320' -> '0319717320'; '0319717320 - 001' -> '0319717320-001'.

    Return '' when the value is not a Vietnamese tax code (e.g. BE0477472701).
    """
    value = re.sub(r'^\s*vn', '', vat or '', flags=re.I)
    if re.search(r'[A-Za-z]', value):
        return ''
    value = re.sub(r'-+', '-', re.sub(r'[^0-9-]', '', value)).strip('-')
    return value if RE_VN_VAT.match(value) else ''


def _province_key(text):
    """'TP. Hồ Chí Minh' / 'Thành phố Hồ Chí Minh' -> 'hochiminh'; 'Tỉnh Khánh Hoà' -> 'khanhhoa'."""
    text = unicodedata.normalize('NFD', (text or '').replace('đ', 'd').replace('Đ', 'D'))
    text = ''.join(c for c in text if unicodedata.category(c) != 'Mn').lower()
    text = re.sub(r'^\s*(thanh pho\s+|tp\.?\s*|tinh\s+)', '', text.strip())
    key = re.sub(r'[^a-z]', '', text)
    return {'hue': 'thuathienhue'}.get(key, key)


class ResPartner(models.Model):
    _inherit = 'res.partner'

    vn_vat_normalized = fields.Char(
        'Normalized VN Tax Code', compute='_compute_vn_vat_normalized', store=True, index=True)
    vn_vat_status = fields.Char(
        'Taxpayer Status', readonly=True,
        help="Taxpayer status returned by the tax code lookup (e.g. active).")
    vn_vat_checked_on = fields.Datetime('Tax Code Checked On', readonly=True)

    @api.depends('vat')
    def _compute_vn_vat_normalized(self):
        for partner in self:
            partner.vn_vat_normalized = normalize_vn_vat(partner.vat)

    @api.constrains('vat', 'parent_id', 'active', 'company_id')
    def _check_vn_vat_unique(self):
        # Only top-level contacts: child contacts inherit the tax code of their company.
        for partner in self.filtered(lambda p: p.vn_vat_normalized and not p.parent_id and p.active):
            duplicate = self.with_context(active_test=True).search([
                ('id', '!=', partner.id),
                ('vn_vat_normalized', '=', partner.vn_vat_normalized),
                ('parent_id', '=', False),
                ('company_id', 'in', [partner.company_id.id, False]),
            ], limit=1)
            if duplicate:
                raise ValidationError(_(
                    "Tax code %(vat)s already exists on «%(name)s». Open that contact instead of creating a new one.",
                    vat=partner.vn_vat_normalized, name=duplicate.display_name))

    @api.model
    def vn_vat_lookup(self, vat):
        """Look up one tax code.

        Return {'name', 'address', 'status', 'international_name'} or None when
        not found or the service cannot be reached.
        """
        vat = normalize_vn_vat(vat)
        if not vat:
            return None
        url = self.env['ir.config_parameter'].sudo().get_param(PARAM_LOOKUP_URL) or DEFAULT_LOOKUP_URL
        try:
            response = requests.get(url.format(vat=vat), timeout=8)
            result = response.json() if response.ok else {}
        except (requests.RequestException, ValueError) as error:
            _logger.warning("Tax code lookup %s failed: %s", vat, error)
            return None
        data = result.get('data') if result.get('code') == '00' else None
        if not data or not data.get('name'):
            return None
        return {
            'name': data['name'].strip(),
            'address': (data.get('address') or '').strip(),
            'status': (data.get('status') or '').strip(),
            'international_name': (data.get('internationalName') or '').strip(),
        }

    def _vn_vat_values(self, result, overwrite):
        values = {'vn_vat_status': result['status'] or False, 'vn_vat_checked_on': fields.Datetime.now()}
        if overwrite or not self.name:
            values['name'] = result['name']
        if result['address'] and (overwrite or not self.street):
            vietnam = self.env.ref('base.vn', raise_if_not_found=False)
            street, state = result['address'], False
            if vietnam:
                street, state = self._vn_split_province(result['address'], vietnam)
                if not self.country_id or self.country_id == vietnam:
                    values['country_id'] = vietnam.id
            values['street'] = street
            if state:
                values['state_id'] = state.id
        return values

    @api.model
    def _vn_split_province(self, address, vietnam):
        """Split '..., Phường X, TP Hồ Chí Minh' into ('..., Phường X', <state TP Hồ Chí Minh>)."""
        head, sep, last = address.rpartition(',')
        if not sep:
            return address, False
        key = _province_key(last)
        states = self.env['res.country.state'].search([('country_id', '=', vietnam.id)])
        state = states.filtered(lambda s: _province_key(s.name) == key)[:1]
        return (head.strip(), state) if state else (address, False)

    def action_vn_vat_lookup(self):
        self.ensure_one()
        if not normalize_vn_vat(self.vat):
            raise UserError(_("A Vietnamese tax code has 10 digits (branches: 10 digits - 3 digits)."))
        result = self.vn_vat_lookup(self.vat)
        if not result:
            raise UserError(_("Could not look up tax code %s (no data or no internet connection).", self.vat))
        self.write(self._vn_vat_values(result, overwrite=True))
        return True

    @api.onchange('vat')
    def _onchange_vn_vat_lookup(self):
        vat = normalize_vn_vat(self.vat)
        if not vat:
            return
        duplicate = self.search([
            ('vn_vat_normalized', '=', vat), ('parent_id', '=', False),
            ('id', '!=', self._origin.id or 0)], limit=1)
        if duplicate:
            return {'warning': {
                'title': _("Tax code already exists"),
                'message': _("Tax code %(vat)s already exists on «%(name)s».", vat=vat, name=duplicate.display_name),
            }}
        if not self.parent_id and not self.name:
            result = self.vn_vat_lookup(vat)
            if result:
                self.update(self._vn_vat_values(result, overwrite=False))
                if 'is_company' in self._fields:
                    self.is_company = True

    @api.onchange('email', 'phone')
    def _onchange_vn_duplicate_contact(self):
        domains = []
        if self.email and '@' in self.email:
            domains.append([('email', '=ilike', self.email.strip())])
        if self.phone and len(re.sub(r'\D', '', self.phone)) >= 9:
            domains.append([('phone_mobile_search', '=', self.phone)])
        for domain in domains:
            duplicate = self.search(domain + [('id', '!=', self._origin.id or 0)], limit=1)
            if duplicate:
                return {'warning': {
                    'title': _("Possible duplicate"),
                    'message': _("Contact «%s» already uses this email/phone.", duplicate.display_name),
                }}
