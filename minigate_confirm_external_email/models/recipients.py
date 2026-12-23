"""Who outside the company would receive a message posted now on a document.

The list comes from Odoo's own rule (`_notify_get_recipients` of the document's model: followers of the «Discussions»
subtype + the people the message is addressed to, minus the author), so it changes when Odoo or another module changes
that rule. «Outside» = a contact without an internal user (customers, suppliers, portal users)."""
from odoo.tools import email_normalize

LIST_MAX = 12  # names shown in the question; the rest is counted


def _check_read(record):
    if hasattr(record, "check_access"):  # Odoo 18+
        record.check_access("read")
    else:  # Odoo 17
        record.check_access_rights("read")
        record.check_access_rule("read")


def odoo_recipients(record, partner_ids):
    """Recipient data of a comment posted now by the current user on `record` (one document)."""
    env = record.env
    subtype = env.ref("mail.mt_comment")
    vals = {
        "model": record._name,
        "res_id": record.id,
        "message_type": "comment",
        "subtype_id": subtype.id,
        "partner_ids": list(partner_ids),
        "author_id": env.user.partner_id.id,
    }
    message = env["mail.message"].new(dict(vals, partner_ids=[(6, 0, list(partner_ids))]))
    return record._notify_get_recipients(message, vals)


def external_recipients(env, model, res_id, partner_ids=(), emails=()):
    """[{'name', 'email'}] of the people outside the company who would receive the message, sorted by name.

    Raises AccessError when the user cannot read the document."""
    if model not in env or "message_follower_ids" not in env[model]._fields:
        return []
    record = env[model].browse(int(res_id)).exists()
    if not record:
        return []
    _check_read(record)
    pids = [int(p) for p in partner_ids or [] if p]
    data = odoo_recipients(record, pids)
    ext_ids = [r["id"] for r in data if r.get("id") and r.get("share") and r.get("notif") != "inbox"]
    # sudo: only the name and email of people who will receive this message, on a document the user can read
    partners = env["res.partner"].sudo().browse(ext_ids)
    out = {p.id: {"name": p.name or p.email or "", "email": p.email or ""} for p in partners}
    seen = {email_normalize(v["email"]) for v in out.values() if v["email"]}
    # Odoo 19+: addresses written by hand without a contact; all versions: suggested addresses not yet a contact
    extra = [r.get("email_normalized") for r in data if not r.get("id") and r.get("notif") == "email"]
    for email in list(emails or []) + extra:
        norm = email_normalize(email or "")
        if norm and norm not in seen:
            seen.add(norm)
            out[norm] = {"name": email, "email": email}
    return sorted(out.values(), key=lambda v: (v["name"] or "").lower())
