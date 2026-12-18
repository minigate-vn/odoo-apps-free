from markupsafe import Markup

from odoo import _, api, models
from odoo.exceptions import AccessError, UserError
from odoo.tools.misc import format_datetime

MAX_MESSAGES = 50
CHANNEL = "discuss.channel"


def _check_read(records):
    """Raise if the current user cannot read all these records."""
    records.check_access_rights("read")
    records.check_access_rule("read")


class MailMessage(models.Model):
    _inherit = "mail.message"

    # ------------------------------------------------------------------------------------------------ helpers
    def _mg_check_read(self):
        """Raise if the current user cannot read all these records (normal access rules of Discuss)."""
        return _check_read(self)

    @api.model
    def _mg_my_channel(self, channel_id):
        """The channel, if the current user is a member of it; otherwise an error."""
        member = self.env["discuss.channel.member"].search(
            [("channel_id", "=", int(channel_id)), ("partner_id", "=", self.env.user.partner_id.id)], limit=1)
        if not member:
            raise AccessError(_("You can only forward to a channel you are a member of."))
        return member.channel_id

    @api.model
    def _mg_chat_with(self, partner_id):
        """The direct chat between the current user and this colleague (opened if it does not exist)."""
        partner = self.env["res.partner"].browse(int(partner_id)).exists()
        if not partner or not partner.user_ids.filtered(lambda u: not u.share):
            raise UserError(_("You can only forward to a colleague who uses Odoo."))
        Channel = self.env["discuss.channel"]
        return Channel.channel_get(partners_to=partner.ids)

    def _mg_preview(self):
        self.ensure_one()
        text = " ".join(Markup(self.body or "").striptags().split())
        return text[:140] + ("…" if len(text) > 140 else "")

    # ------------------------------------------------------------------------------------------------ called by the dialog
    @api.model
    def mg_forward_candidates(self, channel_id, message_id):
        """The last messages of a Discuss conversation that can be forwarded (newest first, at most 50),
        always including the message the user clicked on."""
        # the conversation the user is looking at: they may read it without being a member (public channel)
        channel = self.env["discuss.channel"].browse(int(channel_id)).exists()
        if not channel:
            raise UserError(_("This conversation does not exist any more."))
        _check_read(channel)
        domain = [("model", "=", CHANNEL), ("res_id", "=", channel.id), ("message_type", "=", "comment")]
        messages = self.search(domain, order="id desc", limit=MAX_MESSAGES)
        clicked = self.browse(int(message_id)).exists()
        if clicked and clicked not in messages and clicked.model == CHANNEL and clicked.res_id == channel.id:
            messages = (clicked | messages[:MAX_MESSAGES - 1]).sorted("id", reverse=True)
        messages._mg_check_read()
        return [{
            "id": m.id,
            "author": m.author_id.name or m.email_from or "",
            "date": format_datetime(self.env, m.date, dt_format="short"),
            "text": m._mg_preview(),
            "files": m.attachment_ids.mapped("name"),
        } for m in messages if (m.body and m._mg_preview()) or m.attachment_ids]

    @api.model
    def mg_forward_targets(self, search="", limit=8):
        """Colleagues (internal users) and the channels / groups the current user is in, matching `search`."""
        search = (search or "").strip()
        users = self.env["res.users"].search(
            [("share", "=", False), ("id", "!=", self.env.uid)] + ([("name", "ilike", search)] if search else []),
            limit=limit, order="name")
        members = self.env["discuss.channel.member"].search(
            [("partner_id", "=", self.env.user.partner_id.id), ("channel_id.channel_type", "in", ["channel", "group"])]
            + ([("channel_id.name", "ilike", search)] if search else []),
            limit=limit)
        return ([{"type": "partner", "id": u.partner_id.id, "name": u.name} for u in users]
                + [{"type": "channel", "id": m.channel_id.id, "name": m.channel_id.name}
                   for m in members.sorted(lambda m: (m.channel_id.name or "").lower())])

    @api.model
    def mg_forward(self, message_ids, target_type, target_id):
        """Post a copy of each message (oldest first) in the target conversation, with a "Forwarded from" line and a
        copy of its files. Returns the id and name of the target conversation."""
        message_ids = [int(i) for i in message_ids or []]
        if not message_ids:
            raise UserError(_("Choose at least one message to forward."))
        if len(message_ids) > MAX_MESSAGES:
            raise UserError(_("You can forward at most %s messages at once.", MAX_MESSAGES))
        messages = self.browse(message_ids).exists()
        if len(messages) != len(set(message_ids)) or any(m.model != CHANNEL for m in messages):
            raise UserError(_("Only Discuss messages can be forwarded here."))
        messages._mg_check_read()
        if target_type == "partner":
            target = self._mg_chat_with(target_id)
            label = self.env["res.partner"].browse(int(target_id)).name
        elif target_type == "channel":
            target = self._mg_my_channel(target_id)
            label = target.name
        else:
            raise UserError(_("Choose a colleague or a channel."))
        for message in messages.sorted("id"):
            author = message.author_id.name or message.email_from or _("unknown")
            header = Markup('<p class="o_mg_forwarded_from"><em>%s</em></p>') % _(
                "Forwarded from %(author)s · %(date)s",
                author=author, date=format_datetime(self.env, message.date, dt_format="short"))
            body = header + (message.body or Markup(""))
            # copies of the files, attached through the composer model like a file the user uploads (the original files
            # stay where they are); the user can read them because they can read the message
            files = self.env["ir.attachment"]
            for attachment in message.attachment_ids:   # one by one: copy() of Odoo 17 takes a single record
                files |= attachment.copy({"res_model": "mail.compose.message", "res_id": 0})
            target.message_post(body=body, message_type="comment", subtype_xmlid="mail.mt_comment",
                                attachment_ids=files.ids)
        return {"id": target.id, "name": label, "count": len(messages)}
