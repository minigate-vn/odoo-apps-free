# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
"""Official company registers, one function per source.

Each function takes (number, keys) and returns a dict
    {'name', 'street', 'zip', 'city', 'state_code', 'country_code', 'status'}
or None when the number is unknown. Network or service errors raise LookupFailed.
Only company details are returned: never names of owners, directors or representatives.
"""
import hashlib
import json
import re
import threading
import time
import xml.etree.ElementTree as ET
from collections import OrderedDict

import requests

TIMEOUT = 10            # seconds for one request when the user clicked the button
AUTO_TIMEOUT = 4        # seconds for a whole lookup started while the user is typing


class LookupFailed(Exception):
    """The service could not be reached or answered with an error."""


EU_CODES = {'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'EL', 'ES', 'FI', 'FR', 'HR', 'HU', 'IE', 'IT',
            'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK', 'XI'}
# Odoo country code -> prefix of the tax ID when it differs
PREFIX_OF_COUNTRY = {'GR': 'EL'}
COUNTRY_OF_PREFIX = {'EL': 'GR', 'XI': 'GB'}
PATTERNS = {
    'VN': r'^[0-9]{10}(-[0-9]{3})?$',
    'NO': r'^[0-9]{9}$',
    'CH': r'^[0-9]{9}$',
    'TW': r'^[0-9]{8}$',
    'GB': r'^[0-9]{9}([0-9]{3})?$',
    'JP': r'^[0-9]{13}$',
    'AU': r'^[0-9]{11}$',
}
EU_PATTERN = r'^[0-9A-Z+*]{2,12}$'
KNOWN = set(PATTERNS) | EU_CODES


def split_tax_id(vat, country_code=None):
    """Return (prefix, number) of a tax ID, e.g. ('BE', '0477472701'), ('VN', '0319717320-001'),
    ('CH', '116281710'); ('', '') when the country is not supported or the number does not fit.

    The prefix written in the number wins over the country of the contact.
    """
    text = (vat or '').upper().strip()
    if not text:
        return '', ''
    text = re.sub(r'\s*(MWST|TVA|IVA|MVA|VAT)\s*$', '', text)
    prefix = ''
    if text.startswith('CHE'):
        prefix, text = 'CH', text[3:]
    elif re.match(r'^[A-Z]{2}', text) and text[:2] in KNOWN:
        prefix, text = text[:2], text[2:]
    if prefix == 'VN' or (not prefix and (country_code in (None, '', 'VN'))):
        # Vietnam keeps the branch suffix -001
        number = re.sub(r'-+', '-', re.sub(r'[^0-9-]', '', text)).strip('-')
        if re.search(r'[A-Z]', text) or not re.match(PATTERNS['VN'], number):
            return '', ''
        return 'VN', number
    if not prefix:
        prefix = PREFIX_OF_COUNTRY.get(country_code, country_code or '')
    number = re.sub(r'[^0-9A-Z+*]', '', text)
    if prefix == 'JP':
        number = number.lstrip('T')           # invoice registration number T + corporate number
    pattern = PATTERNS.get(prefix) or (EU_PATTERN if prefix in EU_CODES else None)
    if not pattern or not re.match(pattern, number):
        return '', ''
    return prefix, number


def duplicate_key(prefix, number):
    """Same company, same key: XI (Northern Ireland) numbers are GB numbers."""
    return f"{'GB' if prefix == 'XI' else prefix}:{number}" if prefix else ''


_call = threading.local()


def _timeout():
    """Seconds the next request may take: TIMEOUT, or less when the lookup has a deadline."""
    deadline = getattr(_call, 'deadline', None)
    if deadline is None:
        return TIMEOUT
    left = deadline - time.monotonic()
    if left <= 0:
        raise LookupFailed('out of time')
    return min(TIMEOUT, left)


def auto_deadline():
    return time.monotonic() + AUTO_TIMEOUT


def ask_source(code, prefix, number, keys, deadline=None):
    """Ask one source. With a deadline (time.monotonic() value), give up at that moment whatever happens.

    The timeout of `requests` is per connection attempt and per read, and does not cover name resolution: a slow
    service can take much longer. So with a deadline the calls run in a thread of their own (no database access
    there) and the caller stops waiting in time.
    """
    func = SOURCES[code][0]
    kwargs = {'prefix': prefix} if code == 'eu_vies' else {}
    if deadline is None:
        return func(number, keys, **kwargs)
    answer = {}

    def work():
        _call.deadline = deadline
        try:
            answer['result'] = func(number, keys, **kwargs)
        except Exception as error:  # noqa: BLE001 - raised again in the caller
            answer['error'] = error

    left = deadline - time.monotonic()
    if left > 0:
        thread = threading.Thread(target=work, name='vat_lookup', daemon=True)
        thread.start()
        thread.join(left)
    if 'error' in answer:
        raise answer['error']
    if 'result' not in answer:
        raise LookupFailed('out of time')
    return answer['result']


def fingerprint(*values):
    """Digest standing for keys and settings, so that no key is kept in clear as a dictionary key."""
    return hashlib.sha256(json.dumps(values, sort_keys=True).encode()).hexdigest()


class AnswerMemory:
    """Answers of the registers, kept in the memory of this process only (never in the database or the log)."""
    FOUND_SECONDS = 24 * 3600
    UNKNOWN_SECONDS = 10 * 60
    MAX_ITEMS = 1000

    def __init__(self):
        self.clock = time.monotonic
        self._items = OrderedDict()     # key -> (end, result or None), oldest first
        self._lock = threading.Lock()

    def get(self, key):
        """(True, copy of the result or None) when remembered, else (False, None)."""
        with self._lock:
            if key not in self._items:
                return False, None
            end, result = self._items[key]
            if self.clock() >= end:
                del self._items[key]
                return False, None
            return True, dict(result) if result else None

    def put(self, key, result):
        seconds = self.FOUND_SECONDS if result else self.UNKNOWN_SECONDS
        with self._lock:
            self._items.pop(key, None)
            self._items[key] = (self.clock() + seconds, dict(result) if result else None)
            while len(self._items) > self.MAX_ITEMS:
                self._items.popitem(last=False)

    def clear(self):
        with self._lock:
            self._items.clear()


memory = AnswerMemory()


def _get(url, **kw):
    try:
        response = requests.get(url, timeout=_timeout(), **kw)
    except requests.RequestException as error:
        # only the kind of error: its text can hold the address, and with it the customer's key (Japan, Australia)
        raise LookupFailed(type(error).__name__) from error
    return response


def _clean(value):
    value = (value or '').strip()
    return '' if value in ('---', '-') else value


# ---------------------------------------------------------------------------- Vietnam
_token_cache = {}


def vn_casso(number, keys):
    """Casso Open Platform: a private service, not a tax authority (replaces the free VietQR endpoint). Keys: app_id, app_secret."""
    app_id, secret = keys.get('key1'), keys.get('key2')
    if not app_id or not secret:
        raise LookupFailed('missing key')
    token_key = fingerprint('casso', app_id, secret)
    bearer, until = _token_cache.get(token_key, ('', 0))
    if time.time() > until - 30:
        try:
            r = requests.post('https://openapi.casso.vn/oauth/token', json={'app_id': app_id, 'app_secret': secret},
                              timeout=_timeout())
            data = r.json()
        except (requests.RequestException, ValueError) as error:
            raise LookupFailed(type(error).__name__) from error
        bearer = data.get('access_token')
        if not bearer:
            raise LookupFailed('bearer refused')
        _token_cache[token_key] = (bearer, time.time() + int(data.get('expires_in') or 900))
    r = _get(f'https://openapi.casso.vn/idkit/v1/business/{number}', headers={'Authorization': f'Bearer {bearer}'})
    if r.status_code == 404:
        return None
    try:
        data = r.json()
    except ValueError as error:
        raise LookupFailed('bad answer') from error
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    # Accept {"data": {...}}, {"business": {...}} or {"data": {"business": {...}}}
    item = data.get('data', data) if isinstance(data, dict) else {}
    item = item.get('business', item) if isinstance(item, dict) else {}
    if not item or not item.get('name'):
        return None
    return {'name': item['name'].strip(), 'street': (item.get('address') or '').strip(),
            'status': (item.get('status') or '').strip(), 'country_code': 'VN'}


def vn_vietqr(number, keys):
    """Free legacy VietQR endpoint: may stop at any time."""
    url = keys.get('url') or 'https://api.vietqr.io/v2/business/{vat}'
    r = _get(url.format(vat=number))
    try:
        result = r.json() if r.ok else {}
    except ValueError as error:
        raise LookupFailed('bad answer') from error
    data = result.get('data') if result.get('code') == '00' else None
    if not data or not data.get('name'):
        return None
    return {'name': data['name'].strip(), 'street': (data.get('address') or '').strip(),
            'status': (data.get('status') or '').strip(), 'country_code': 'VN'}


# ---------------------------------------------------------------------------- Europe
def eu_vies(number, keys, prefix='BE'):
    """EU VIES (European Commission): 27 member states + XI. Name and address only where the state shares them."""
    r = _get(f'https://ec.europa.eu/taxation_customs/vies/rest-api/ms/{prefix}/vat/{number}')
    try:
        data = r.json()
    except ValueError as error:
        raise LookupFailed('bad answer') from error
    if not r.ok or data.get('userError') not in ('VALID', 'INVALID'):
        raise LookupFailed(data.get('userError') or f'HTTP {r.status_code}')
    if not data.get('isValid'):
        return None
    lines = [x.strip() for x in _clean(data.get('address')).replace(',', '\n').split('\n') if x.strip()]
    zip_code = city = ''
    if len(lines) > 1:
        m = re.match(r'^([0-9A-Z][0-9A-Z -]{2,9}?)\s+(\D.*)$', lines[-1])
        if m and re.search(r'\d', m.group(1)):
            zip_code, city = m.group(1).strip(), m.group(2).strip()
            lines = lines[:-1]
    return {'name': _clean(data.get('name')), 'street': ', '.join(lines), 'zip': zip_code, 'city': city,
            'status': 'Valid VAT number (VIES)', 'country_code': COUNTRY_OF_PREFIX.get(prefix, prefix)}


def no_brreg(number, keys):
    """Norway, Brønnøysund Register Centre (open data, NLOD licence)."""
    r = _get(f'https://data.brreg.no/enhetsregisteret/api/enheter/{number}')
    if r.status_code in (404, 410):
        return None
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    data = r.json()
    addr = data.get('forretningsadresse') or data.get('postadresse') or {}
    status = 'Deleted' if data.get('slettedato') else 'Bankrupt' if data.get('konkurs') else 'Registered'
    return {'name': data.get('navn', ''), 'street': ', '.join(addr.get('adresse') or []),
            'zip': addr.get('postnummer', ''), 'city': (addr.get('poststed') or '').title(),
            'status': status, 'country_code': 'NO'}


def ch_uid(number, keys):
    """Switzerland, UID register of the Federal Statistical Office (public web service, 20 calls a minute)."""
    body = ('<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" '
            'xmlns:uid="http://www.uid.admin.ch/xmlns/uid-wse" xmlns:ns="http://www.ech.ch/xmlns/eCH-0097/5">'
            '<soapenv:Body><uid:GetByUID><uid:uid><ns:uidOrganisationIdCategorie>CHE</ns:uidOrganisationIdCategorie>'
            f'<ns:uidOrganisationId>{number}</ns:uidOrganisationId></uid:uid></uid:GetByUID></soapenv:Body></soapenv:Envelope>')
    try:
        r = requests.post('https://www.uid-wse.admin.ch/V5.0/PublicServices.svc', data=body.encode(), timeout=_timeout(),
                          headers={'Content-Type': 'text/xml; charset=utf-8',
                                   'SOAPAction': '"http://www.uid.admin.ch/xmlns/uid-wse/IPublicServices/GetByUID"'})
    except requests.RequestException as error:
        raise LookupFailed(type(error).__name__) from error
    text = r.text or ''
    if 'Data_validation_failed' in text or 'Request_limit_exceeded' in text:
        raise LookupFailed('UID service refused the request')
    if not r.ok and 'GetByUIDResult' not in text:
        return None

    def tag(name):
        m = re.search(rf'<{name}[^>]*>([^<]*)</{name}>', text)
        return m.group(1).strip() if m else ''
    name = tag('organisationName')
    if not name:
        return None
    street = ' '.join(x for x in (tag('street'), tag('houseNumber')) if x)
    return {'name': name, 'street': street, 'zip': tag('swissZipCode'), 'city': tag('town'),
            'state_code': tag('cantonAbbreviation'), 'status': 'Registered (UID)', 'country_code': 'CH'}


def gb_hmrc(number, keys):
    """United Kingdom, HMRC «Check a UK VAT number» v2. Keys: client_id, client_secret (customer's own)."""
    client_id, secret = keys.get('key1'), keys.get('key2')
    if not client_id or not secret:
        raise LookupFailed('missing key')
    token_key = fingerprint('hmrc', client_id, secret)
    bearer, until = _token_cache.get(token_key, ('', 0))
    if time.time() > until - 30:
        try:
            r = requests.post('https://api.service.hmrc.gov.uk/oauth/token', timeout=_timeout(), data={
                'grant_type': 'client_credentials', 'client_id': client_id, 'client_secret': secret, 'scope': 'read:vat'})
            data = r.json()
        except (requests.RequestException, ValueError) as error:
            raise LookupFailed(type(error).__name__) from error
        bearer = data.get('access_token')
        if not bearer:
            raise LookupFailed('bearer refused')
        _token_cache[token_key] = (bearer, time.time() + int(data.get('expires_in') or 3600))
    r = _get(f'https://api.service.hmrc.gov.uk/organisations/vat/check-vat-number/lookup/{number}',
             headers={'Authorization': f'Bearer {bearer}', 'Accept': 'application/vnd.hmrc.2.0+json'})
    if r.status_code == 404:
        return None
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    target = r.json().get('target') or {}
    addr = target.get('address') or {}
    return {'name': target.get('name', ''), 'street': ', '.join(addr.get(f'line{i}', '') for i in (1, 2) if addr.get(f'line{i}')),
            'city': addr.get('line3', '') or addr.get('line4', ''), 'zip': addr.get('postcode', ''),
            'status': 'VAT registered (HMRC)', 'country_code': 'GB'}


# ---------------------------------------------------------------------------- Asia-Pacific
def tw_gcis(number, keys):
    """Taiwan, Ministry of Economic Affairs company register (GCIS open data)."""
    url = ('https://data.gcis.nat.gov.tw/od/data/api/5F64D864-61CB-4D0D-8AD9-492047CC1EA6'
           f'?$format=json&$filter=Business_Accounting_NO%20eq%20{number}&$skip=0&$top=1')
    r = _get(url)
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    if not r.text.strip():
        return None
    try:
        rows = r.json()
    except ValueError as error:
        raise LookupFailed('bad answer') from error
    if not rows:
        return None
    row = rows[0]
    return {'name': row.get('Company_Name', ''), 'street': row.get('Company_Location', ''),
            'status': row.get('Company_Status_Desc', ''), 'country_code': 'TW'}


def jp_nta(number, keys):
    """Japan, National Tax Agency corporate number Web-API. Key: the customer's own application ID."""
    app_id = keys.get('key1')
    if not app_id:
        raise LookupFailed('missing key')
    r = _get(f'https://api.houjin-bangou.nta.go.jp/4/num?id={app_id}&number={number}&type=12&history=0')
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    try:
        root = ET.fromstring(r.content)
    except ET.ParseError as error:
        raise LookupFailed('bad answer') from error
    corp = root.find('corporation')
    if corp is None:
        return None

    def get(tag):
        return (corp.findtext(tag) or '').strip()
    post = get('postCode')
    return {'name': get('name'), 'street': get('cityName') + get('streetNumber'), 'city': '',
            'zip': f'{post[:3]}-{post[3:]}' if len(post) == 7 else post, 'state_name': get('prefectureName'),
            'status': 'Closed' if get('closeDate') else 'Registered (NTA)', 'country_code': 'JP'}


def au_abr(number, keys):
    """Australia, ABN Lookup (Australian Business Register). Key: the customer's own GUID (free)."""
    guid = keys.get('key1')
    if not guid:
        raise LookupFailed('missing key')
    r = _get(f'https://abr.business.gov.au/json/AbnDetails.aspx?abn={number}&callback=c&guid={guid}')
    if not r.ok:
        raise LookupFailed(f'HTTP {r.status_code}')
    m = re.search(r'^\s*c\((.*)\)\s*;?\s*$', r.text, re.S)
    try:
        data = json.loads(m.group(1) if m else r.text)
    except ValueError as error:
        raise LookupFailed('bad answer') from error
    if data.get('Message') and not data.get('EntityName'):
        if 'guid' in data['Message'].lower():
            raise LookupFailed(data['Message'])
        return None
    if not data.get('EntityName'):
        return None
    return {'name': data['EntityName'], 'street': '', 'zip': data.get('AddressPostcode', ''),
            'state_code': data.get('AddressState', ''), 'status': data.get('AbnStatus', ''), 'country_code': 'AU'}


# code of the source record -> (function, prefixes it serves)
SOURCES = {
    'vn_casso': (vn_casso, {'VN'}),
    'vn_vietqr': (vn_vietqr, {'VN'}),
    'eu_vies': (eu_vies, EU_CODES),
    'no_brreg': (no_brreg, {'NO'}),
    'ch_uid': (ch_uid, {'CH'}),
    'gb_hmrc': (gb_hmrc, {'GB'}),
    'tw_gcis': (tw_gcis, {'TW'}),
    'jp_nta': (jp_nta, {'JP'}),
    'au_abr': (au_abr, {'AU'}),
}
