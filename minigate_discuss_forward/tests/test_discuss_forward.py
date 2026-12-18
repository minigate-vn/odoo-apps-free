import base64

from markupsafe import Markup

from odoo.exceptions import AccessError, UserError
from odoo.tests import TransactionCase, new_test_user, tagged


@tagged("post_install", "-at_install")
class TestDiscussForward(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env["res.lang"]._activate_lang("en_US")
        cls.env = cls.env(context=dict(cls.env.context, lang="en_US", mail_create_nosubscribe=True))
        cls.alice = new_test_user(cls.env, "mg_alice", groups="base.group_user", name="Alice Tran", lang="en_US")
        cls.bob = new_test_user(cls.env, "mg_bob", groups="base.group_user", name="Bob Le", lang="en_US")
        cls.carol = new_test_user(cls.env, "mg_carol", groups="base.group_user", name="Carol Pham", lang="en_US")
        Channel = cls.env["discuss.channel"]
        cls.sales = Channel.create({"name": "MG Sales", "channel_type": "channel"})
        cls._add(cls.sales, (cls.alice | cls.bob).partner_id.ids)
        cls.board = Channel.create({"name": "MG Board", "channel_type": "channel"})
        cls._add(cls.board, cls.alice.partner_id.ids)
        cls.secret = Channel.create({"name": "MG Secret", "channel_type": "group"})
        cls._add(cls.secret, cls.carol.partner_id.ids)
        cls.msg_file = cls.sales.with_user(cls.bob).message_post(
            body=Markup("Price list for <b>Sunrise</b>"), message_type="comment", subtype_xmlid="mail.mt_comment",
            attachment_ids=[cls.env["ir.attachment"].create({
                "name": "prices.txt", "datas": base64.b64encode(b"chair 120"),
                "res_model": "discuss.channel", "res_id": cls.sales.id}).id])
        cls.msg_2 = cls.sales.with_user(cls.bob).message_post(body="Second message", message_type="comment",
                                                               subtype_xmlid="mail.mt_comment")
        cls.msg_secret = cls.secret.with_user(cls.carol).message_post(body="Hidden", message_type="comment",
                                                                       subtype_xmlid="mail.mt_comment")
        cls.Msg = cls.env["mail.message"].with_user(cls.alice)

    @classmethod
    def _add(cls, channel, partner_ids):
        for pid in partner_ids:
            cls.env["discuss.channel.member"].create({"channel_id": channel.id, "partner_id": pid})

    def _last(self, channel):
        return self.env["mail.message"].search([("model", "=", "discuss.channel"), ("res_id", "=", channel.id),
                                                ("message_type", "=", "comment")], order="id desc", limit=1)

    def test_forward_to_colleague_opens_chat_and_copies_files(self):
        res = self.Msg.mg_forward([self.msg_file.id], "partner", self.carol.partner_id.id)
        chat = self.env["discuss.channel"].browse(res["id"])
        self.assertEqual(chat.channel_type, "chat")
        self.assertEqual(set(chat.channel_member_ids.partner_id.ids), {self.alice.partner_id.id, self.carol.partner_id.id})
        new = self._last(chat)
        self.assertEqual(new.author_id, self.alice.partner_id)
        self.assertIn("Forwarded from Bob Le", new.body)
        self.assertIn("<b>Sunrise</b>", new.body)
        self.assertEqual(len(new.attachment_ids), 1)
        copy, orig = new.attachment_ids, self.msg_file.attachment_ids
        self.assertNotEqual(copy, orig)
        self.assertEqual(copy.raw, orig.raw)
        self.assertEqual((copy.res_model, copy.res_id), ("discuss.channel", chat.id))
        self.assertEqual((orig.res_model, orig.res_id), ("discuss.channel", self.sales.id))
        # the same colleague again: the same chat
        self.assertEqual(self.Msg.mg_forward([self.msg_2.id], "partner", self.carol.partner_id.id)["id"], chat.id)

    def test_forward_several_to_channel_oldest_first(self):
        before = self._last(self.board).id or 0
        res = self.Msg.mg_forward([self.msg_2.id, self.msg_file.id], "channel", self.board.id)
        self.assertEqual(res["count"], 2)
        posted = self.env["mail.message"].search([("model", "=", "discuss.channel"), ("res_id", "=", self.board.id),
                                                  ("message_type", "=", "comment"), ("id", ">", before)], order="id")
        self.assertEqual(len(posted), 2)
        self.assertIn("Price list", posted[0].body)
        self.assertIn("Second message", posted[1].body)

    def test_limits_and_rights(self):
        with self.assertRaises(UserError):
            self.Msg.mg_forward([], "channel", self.board.id)
        with self.assertRaises(UserError):
            self.Msg.mg_forward(list(range(1, 52)), "channel", self.board.id)
        with self.assertRaises(AccessError):   # Alice is not in Secret
            self.Msg.mg_forward([self.msg_file.id], "channel", self.secret.id)
        with self.assertRaises(AccessError):   # Alice cannot read the messages of Secret
            self.Msg.mg_forward([self.msg_secret.id], "channel", self.board.id)
        note = self.alice.partner_id.message_post(body="On a contact", message_type="comment")
        with self.assertRaises(UserError):     # not a Discuss message
            self.Msg.mg_forward([note.id], "channel", self.board.id)
        with self.assertRaises(UserError):     # a target that is not a user
            self.Msg.mg_forward([self.msg_2.id], "partner", self.env["res.partner"].create({"name": "Outside"}).id)

    def test_candidates_and_targets(self):
        cands = self.Msg.mg_forward_candidates(self.sales.id, self.msg_file.id)
        ids = [c["id"] for c in cands]
        self.assertIn(self.msg_file.id, ids)
        self.assertIn(self.msg_2.id, ids)
        self.assertLessEqual(len(cands), 50)
        first = next(c for c in cands if c["id"] == self.msg_file.id)
        self.assertEqual(first["author"], "Bob Le")
        self.assertEqual(first["files"], ["prices.txt"])
        with self.assertRaises(AccessError):
            self.Msg.mg_forward_candidates(self.secret.id, self.msg_secret.id)
        # a public channel Carol has not joined: she can read it, so she can forward from it
        carol_cands = self.env["mail.message"].with_user(self.carol).mg_forward_candidates(self.sales.id, self.msg_2.id)
        self.assertIn(self.msg_2.id, [c["id"] for c in carol_cands])
        targets = self.Msg.mg_forward_targets("")
        self.assertIn({"type": "channel", "id": self.board.id, "name": "MG Board"}, targets)
        self.assertNotIn(self.secret.id, [t["id"] for t in targets if t["type"] == "channel"])
        self.assertNotIn(self.alice.partner_id.id, [t["id"] for t in targets if t["type"] == "partner"])
        self.assertEqual([t["id"] for t in self.Msg.mg_forward_targets("Carol") if t["type"] == "partner"],
                         [self.carol.partner_id.id])

    def test_assets_and_guide(self):
        paths = [p[0] if isinstance(p, (list, tuple)) else p
                 for p in self.env["ir.asset"]._get_asset_paths("web.assets_backend", {})]
        for f in ("forward_dialog.js", "forward_dialog.xml", "message_action.js"):
            self.assertTrue(any(p.endswith("minigate_discuss_forward/static/src/js/" + f) for p in paths), f)
        menu = self.env.ref("minigate_discuss_forward.menu_guide")
        self.assertEqual(menu.parent_id, self.env.ref("mail.menu_root_discuss"))
