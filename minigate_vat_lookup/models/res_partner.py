# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
import logging
import re
import unicodedata

from lxml import etree

from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError

from .vat_sources import SOURCES, LookupFailed, ask_source, auto_deadline, duplicate_key, fingerprint, memory, split_tax_id

_logger = logging.getLogger(__name__)

RE_VN_VAT = re.compile(r'^[0-9]{10}(-[0-9]{3})?$')


def is_vn_personal_number(vat, country_code=None):
    """12 digits = personal identification number used as the tax code of a person or household business
    (Vietnam, from 2025). Personal data: never looked up."""
    if country_code not in (None, '', 'VN'):
        return False
    text = re.sub(r'^\s*VN', '', (vat or '').upper())
    return bool(re.fullmatch(r'[0-9]{12}', re.sub(r'[\s.\-]', '', text)))


def normalize_vn_vat(vat):
    """'VN 0319717320' -> '0319717320'; '0319717320 - 001' -> '0319717320-001'.

    Return '' when the value is not a Vietnamese tax code (e.g. BE0477472701).
    """
    prefix, number = split_tax_id(vat, 'VN')
    return number if prefix == 'VN' else ''


def _province_key(text):
    """'TP. Hồ Chí Minh' / 'Thành phố Hồ Chí Minh' -> 'hochiminh'; 'Tỉnh Khánh Hoà' -> 'khanhhoa'."""
    text = unicodedata.normalize('NFD', (text or '').replace('đ', 'd').replace('Đ', 'D'))
    text = ''.join(c for c in text if unicodedata.category(c) != 'Mn').lower()
    text = re.sub(r'^\s*(thanh pho\s+|tp\.?\s*|tinh\s+)', '', text.strip())
    key = re.sub(r'[^a-z]', '', text)
    return {'hue': 'thuathienhue'}.get(key, key)


class ResPartner(models.Model):
    _inherit = 'res.partner'

    mg_vat_key = fields.Char(
        'Tax ID Key', compute='_compute_mg_vat_key', store=True, index=True,
        help="Country + tax ID without spaces, used to find duplicates (e.g. VN:0319717320, BE:0477472701).")
    vn_vat_status = fields.Char(
        'Tax ID Status', readonly=True,
        help="Status returned by the official register (e.g. active, valid VAT number).")
    vn_vat_checked_on = fields.Datetime('Tax ID Checked On', readonly=True)

    @api.model
    def get_view(self, view_id=None, view_type='form', **options):
        """Keep the Tax ID box for the registers when Odoo's own Partner Autocomplete is installed.

        That app turns the Name and Tax ID boxes into suggestion boxes (in its _get_view). In the Tax ID box, the
        Enter key (and Tab in Odoo 20) would pick its first suggestion, replace the answer of the register and save
        the contact. The Tax ID box goes back to a plain box; the Name box keeps its suggestions.
        Done in get_view, which runs after every _get_view: same result whichever app is installed first.
        """
        result = super().get_view(view_id, view_type, **options)
        if 'field_partner_autocomplete' in result['arch']:
            arch = etree.fromstring(result['arch'])
            for node in arch.xpath("//field[@name='vat'][@widget='field_partner_autocomplete']"):
                del node.attrib['widget']
            result['arch'] = etree.tostring(arch, encoding='unicode')
        return result

    @api.model
    def _mg_split_vat(self, vat, country=None):
        return split_tax_id(vat, (country.code if country else None))

    @api.depends('vat', 'country_id')
    def _compute_mg_vat_key(self):
        for partner in self:
            partner.mg_vat_key = duplicate_key(*partner._mg_split_vat(partner.vat, partner.country_id))

    @api.constrains('vat', 'country_id', 'parent_id', 'active', 'company_id')
    def _check_vn_vat_unique(self):
        # Only top-level contacts: child contacts inherit the tax ID of their company.
        for partner in self.filtered(lambda p: p.mg_vat_key and not p.parent_id and p.active):
            duplicate = self.with_context(active_test=True).search([
                ('id', '!=', partner.id),
                ('mg_vat_key', '=', partner.mg_vat_key),
                ('parent_id', '=', False),
                ('company_id', 'in', [partner.company_id.id, False]),
            ], limit=1)
            if duplicate:
                raise ValidationError(_(
                    "Tax code %(vat)s already exists on «%(name)s». Open that contact instead of creating a new one.",
                    vat=partner.mg_vat_key.split(':', 1)[1], name=duplicate.display_name))

    @api.model
    def mg_vat_lookup(self, vat, country=None):
        """Look up one tax ID in the first ready source of its country.

        Return a dict (name, street, zip, city, state_code/state_name, country_code, status, checked_on),
        or None when no source is ready, the number is unknown or the service cannot be reached.
        Always asks the service.
        """
        return self._mg_vat_ask(vat, country)[0]

    @api.model
    def _mg_vat_ask(self, vat, country=None, automatic=False):
        """Return (result or None, failed): failed is True when a service was asked and none answered.

        automatic: lookup started while the user is typing. It uses the remembered answer (24 hours; 10 minutes for
        an unknown number) and stops after AUTO_TIMEOUT seconds in all. Otherwise the service is always asked.
        Every answer is remembered, failures are not.
        """
        if is_vn_personal_number(vat, country.code if country else None):
            return None, False    # a person or household business: personal data, never sent to a register
        prefix, number = self._mg_split_vat(vat, country)
        if not number:
            return None, False
        # sudo: staff cannot read the source list (managers only), but every lookup goes through it
        sources = self.env['minigate.vat.lookup.source'].sudo().search([('enabled', '=', True)])
        sources = [(source.code, source._keys()) for source in sources
                   if prefix in SOURCES.get(source.code, (None, ()))[1] and source._ready()]
        if not sources:
            return None, False
        # one entry per database, company, number and list of sources with their keys: new settings, new lookup
        memory_key = (self.env.cr.dbname, self.env.company.id, prefix, number, fingerprint(*sources))
        if automatic:
            known, result = memory.get(memory_key)
            if known:
                return result, False
        deadline = auto_deadline() if automatic else None
        for code, keys in sources:
            try:
                result = ask_source(code, prefix, number, keys, deadline)
            except LookupFailed as error:
                _logger.warning("Tax ID lookup %s%s at %s failed: %s", prefix, number, code, error)
                continue          # try the next source of the same country (e.g. Casso, then VietQR)
            # the register answered: a result (maybe valid without a name, e.g. Germany in VIES) or unknown
            if result:
                result['checked_on'] = fields.Datetime.now()
            memory.put(memory_key, result)
            return result or None, False
        return None, True

    @api.model
    def vn_vat_lookup(self, vat):
        """Vietnam only (kept for compatibility): {'name', 'address', 'status'} or None."""
        result = self.mg_vat_lookup(vat, self.env.ref('base.vn', raise_if_not_found=False))
        if not result or not result.get('name') or result.get('country_code') != 'VN':
            return None
        return {'name': result['name'], 'address': result.get('street', ''), 'status': result.get('status', '')}

    def _vn_vat_values(self, result, overwrite):
        values = {'vn_vat_status': result.get('status') or False,
                  'vn_vat_checked_on': result.get('checked_on') or fields.Datetime.now()}
        if result.get('name') and (overwrite or not self.name):
            values['name'] = result['name']
        country = self.env['res.country'].search([('code', '=', result.get('country_code'))], limit=1)
        if country and (not self.country_id or overwrite):
            values['country_id'] = country.id
        if any(result.get(k) for k in ('street', 'city', 'zip', 'state_code', 'state_name')) and (overwrite or not self.street):
            street, state = result.get('street', ''), False
            if country and country.code == 'VN':
                street, state = self._vn_split_province(street, country)
            elif country and (result.get('state_code') or result.get('state_name')):
                domain = [('country_id', '=', country.id)]
                domain += [('code', '=ilike', result['state_code'])] if result.get('state_code') else [('name', 'ilike', result['state_name'])]
                state = self.env['res.country.state'].search(domain, limit=1)
            if street:
                values['street'] = street
            for key in ('zip', 'city'):
                if result.get(key):
                    values[key] = result[key]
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
        if is_vn_personal_number(self.vat, self.country_id.code):
            raise UserError(_(
                "12-digit numbers are personal identification numbers of people and household businesses. "
                "This app only looks up companies, so this number is not looked up. Type the details by hand."))
        prefix, number = self._mg_split_vat(self.vat, self.country_id)
        if not number:
            raise UserError(_(
                "This tax ID cannot be looked up: the country is not supported or the number has the wrong length. "
                "See Contacts > Configuration > Tax ID Sources."))
        result = self.mg_vat_lookup(self.vat, self.country_id)
        if not result:
            raise UserError(_("Could not look up tax code %s (no data, no key for this country, or no internet connection).", self.vat))
        self.write(self._vn_vat_values(result, overwrite=True))
        return True

    @api.onchange('vat', 'country_id')
    def _onchange_vn_vat_lookup(self):
        key = duplicate_key(*self._mg_split_vat(self.vat, self.country_id))
        if not key:
            return
        duplicate = self.search([
            ('mg_vat_key', '=', key), ('parent_id', '=', False),
            ('id', '!=', self._origin.id or 0)], limit=1)
        if duplicate:
            return {'warning': {
                'title': _("Tax code already exists"),
                'message': _("Tax code %(vat)s already exists on «%(name)s».", vat=key.split(':', 1)[1], name=duplicate.display_name),
            }}
        if not self.parent_id and not self.name:
            result, failed = self._mg_vat_ask(self.vat, self.country_id, automatic=True)
            if failed:
                return {'warning': {
                    'type': 'notification',     # small message in the corner, the form stays usable
                    'title': _("Tax ID not looked up"),
                    'message': _("The lookup service did not answer. You can go on filling in the form. "
                                 "To try again, type a name and click «Look up tax ID»."),
                }}
            if result and result.get('name'):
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
