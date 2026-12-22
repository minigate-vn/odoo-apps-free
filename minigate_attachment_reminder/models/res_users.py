import re
import unicodedata

from lxml import html as lxml_html

from odoo import api, models

PARAM_DISABLED = "minigate_attachment_reminder.disabled"
PARAM_KEYWORDS = "minigate_attachment_reminder.keywords"

# One phrase per line. A phrase matches as whole words, upper or lower case does not matter.
DEFAULT_KEYWORDS = "\n".join([
    "attached",
    "attachment",
    "attachments",
    "attaching",
    "enclosed",
    "đính kèm",
    "gửi kèm",
    "file kèm",
    "tệp kèm",
    "kèm file",
    "kèm tệp",
])

# Parts of an email that are not the new text: quoted older emails and the signature.
_NOT_NEW_TEXT = (
    "//blockquote"
    " | //*[@data-o-mail-quote]"
    " | //*[@data-o-mail-quote-node]"
    " | //*[contains(concat(' ', normalize-space(@class), ' '), ' o_mail_signature ')]"
    " | //*[contains(concat(' ', normalize-space(@class), ' '), ' gmail_quote ')]"
)


def _get_str(icp, key, default=""):
    """Odoo 20 has typed getters, 17-19 only get_param."""
    if hasattr(icp, "get_str"):
        return icp.get_str(key, default)
    return icp.get_param(key, default)


def _set_str(icp, key, value):
    if hasattr(icp, "set_str"):
        icp.set_str(key, value)
    else:
        icp.set_param(key, value)


def _normalize(text):
    return re.sub(r"\s+", " ", unicodedata.normalize("NFC", text or "")).strip().casefold()


def get_keywords(env):
    """The phrases to look for. An empty setting means the default list."""
    # sudo: system parameters are not readable by ordinary users; only this module's own key is read.
    raw = _get_str(env["ir.config_parameter"].sudo(), PARAM_KEYWORDS, "") or ""
    phrases = [_normalize(line) for line in raw.splitlines()]
    phrases = [p for p in phrases if p]
    return phrases or [_normalize(line) for line in DEFAULT_KEYWORDS.splitlines()]


def is_enabled(env):
    # sudo: same as above, read-only
    return _get_str(env["ir.config_parameter"].sudo(), PARAM_DISABLED, "") not in ("True", "true", "1")


def set_settings(env, enabled, keywords):
    icp = env["ir.config_parameter"].sudo()  # called from Settings, administrators only
    # «on» is stored as an empty / missing parameter and «off» as the text True: works the same on 17-20.
    _set_str(icp, PARAM_DISABLED, "" if enabled else "True")
    text = "\n".join(line.strip() for line in (keywords or "").splitlines() if line.strip())
    _set_str(icp, PARAM_KEYWORDS, "" if _normalize(text) == _normalize(DEFAULT_KEYWORDS) else text)


def new_text(body):
    """The text the person wrote: HTML tags, quoted older emails and the signature are removed."""
    if not body:
        return ""
    body = str(body)
    if "<" not in body:
        return body
    try:
        tree = lxml_html.fragment_fromstring(body, create_parent="div")
    except Exception:  # noqa: BLE001 broken HTML: compare the raw text rather than block the email
        return re.sub(r"<[^>]+>", " ", body)
    for el in tree.xpath(_NOT_NEW_TEXT):
        if el.getparent() is not None:
            el.drop_tree()
    return tree.text_content()


def find_keyword(text, keywords):
    """First phrase found in the text as whole words, or None."""
    text = _normalize(text)
    if not text:
        return None
    for phrase in keywords:
        if re.search(r"(?<!\w)" + re.escape(phrase) + r"(?!\w)", text):
            return phrase
    return None


class ResUsers(models.Model):
    _inherit = "res.users"

    @api.model
    def mg_attachment_reminder_check(self, body):
        """Called by the browser just before sending, only when no file is attached.

        Returns the phrase that mentions an attachment, or False. Reads nothing but the text it receives and the
        module's two settings; stores nothing."""
        if not self.env.user._is_internal() or not is_enabled(self.env):
            return False
        return find_keyword(new_text(body), get_keywords(self.env)) or False
