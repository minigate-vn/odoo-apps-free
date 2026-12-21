from odoo import models
from odoo.tools import email_normalize

from .access import readable


class Base(models.AbstractModel):
    _inherit = "base"

    # Odoo 19+ proposes the people of the last email as recipients when the chatter opens. It reads the author and
    # the recipients of that email as the person who opens the record: if one of them is a contact this person may not
    # see (a customer of another company who replied by email), the whole chatter fails with an access error.
    # Fix: only in that case, prepare the suggestions as superuser WITHOUT creating contacts, then remove every contact
    # the person may not see (and their email address). The person sees no new customer; the chatter just opens.
    def _message_get_suggested_recipients_batch(self, reply_discussion=False, reply_message=None,
                                                no_create=True, primary_email=False, additional_partners=None):
        kwargs = dict(reply_discussion=reply_discussion, reply_message=reply_message, no_create=no_create,
                      primary_email=primary_email, additional_partners=additional_partners)
        hidden = self.env["res.partner"] if self.env.su or not self else self._mg_hidden_partners(reply_discussion, reply_message, primary_email)
        if not hidden:
            return super()._message_get_suggested_recipients_batch(**kwargs)
        kwargs["no_create"] = True
        # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
        result = super(Base, self.sudo())._message_get_suggested_recipients_batch(**kwargs)
        partner_ids = {r["partner_id"] for recipients in result.values() for r in recipients if r.get("partner_id")}
        allowed_ids = set(readable(self.env["res.partner"].browse(partner_ids)).ids)
        # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
        hidden_emails = {e for e in hidden.sudo().mapped("email_normalized") if e}
        return {
            res_id: [r for r in recipients
                     if (r["partner_id"] in allowed_ids if r.get("partner_id")
                         else email_normalize(r.get("email") or "") not in hidden_emails)]
            for res_id, recipients in result.items()
        }

    def _mg_hidden_partners(self, reply_discussion, reply_message, primary_email=False):
        """Contacts Odoo reads to prepare the suggestions that the current user may not read: the customer of the
        record itself (e.g. the customer of an analytic account) and the people of the message Odoo looks at
        (the same one as Odoo: the reply-to message, or the last discussion message of each record)."""
        # sudo: only to list the contacts Odoo will read; nothing is returned to the user from here
        partners = self.env["res.partner"].sudo()
        for suggested in self.sudo()._message_add_suggested_recipients(force_primary_email=primary_email).values():
            partners |= suggested["partners"]
        if reply_message:
            # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
            messages = reply_message.sudo()
        elif reply_discussion and "message_ids" in self:
            # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
            sorted_messages = self.sudo()._sort_suggested_messages(self.sudo().message_ids)
            # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
            messages = self.env["mail.message"].sudo()
            for record in self:
                messages |= next((m for m in sorted_messages if m.res_id == record.id and m.message_type in ("comment", "email")),
                                 # sudo: only to read who wrote / received the message; hidden contacts are removed from the result below
                                 self.env["mail.message"].sudo())
        else:
            # sudo: same as above, empty set
            messages = self.env["mail.message"].sudo()
        partners |= messages.author_id | messages.partner_ids
        if "partner_cc_ids" in messages._fields:
            partners |= messages.partner_cc_ids
        partners = partners.with_env(self.env)
        return partners - readable(partners)
