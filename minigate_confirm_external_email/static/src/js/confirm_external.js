/** @odoo-module **/
// Confirm Before Emailing Customers: before «Send» under a document, show who outside the company will receive
// the message by email and ask. Log notes, Discuss and editing an old message are never checked.
// The full email window shows a yellow line instead (server side, mail_compose_message.py).
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { Composer } from "@mail/core/common/composer";
import { jsonrpc as rpc } from "@web/core/network/rpc_service";

/** The partner ids and email addresses Odoo would post to, computed the same way Odoo does when sending. */
async function postTargets(composer) {
    const c = composer.props.composer;
    const thread = composer.thread;
    const params = await composer.threadService.getMessagePostParams({
        attachments: c.attachments || [],
        body: c.textInputContent || "",
        cannedResponseIds: (c.cannedResponses || []).map((r) => r.id),
        isNote: false,
        mentionedChannels: c.mentionedChannels || [],
        mentionedPartners: c.mentionedPartners || [],
        thread,
    });
    const data = params.post_data || {};
    return {
        partnerIds: [...(data.partner_ids || []), ...(data.partner_cc_ids || [])],
        emails: [...(data.partner_emails || []), ...(data.partner_cc_emails || [])],
    };
}

function askSender(dialogService, result) {
    const lines = result.recipients.map((p) => (p.email && p.email !== p.name ? `• ${p.name} <${p.email}>` : `• ${p.name}`));
    if (result.total > result.recipients.length) {
        lines.push(_t("… and %s more", result.total - result.recipients.length));
    }
    return new Promise((resolve) => {
        let answered = false;
        const answer = (value) => {
            if (!answered) {
                answered = true;
                resolve(value);
            }
        };
        dialogService.add(
            ConfirmationDialog,
            {
                title: _t("Email people outside your company?"),
                body: _t("This message will be emailed to people outside your company:") + "\n" + lines.join("\n"),
                confirmLabel: _t("Send"),
                cancelLabel: _t("Go back"),
                confirm: () => answer(true),
                cancel: () => answer(false),
            },
            { onClose: () => answer(false) }
        );
    });
}

/** true = go on with sending. Any error → send, with a short warning: this app must never stop work. */
export async function mgConfirmExternalOk(composer) {
    const thread = composer.thread;
    let result;
    try {
        const { partnerIds, emails } = await postTargets(composer);
        result = await rpc("/web/dataset/call_kw/res.users/mg_confirm_external_check", {
            model: "res.users",
            method: "mg_confirm_external_check",
            args: [thread.model, thread.id, partnerIds, emails],
            kwargs: {},
        });
    } catch {
        composer.env.services.notification.add(_t("Could not check who outside your company will receive this message."), {
            type: "warning",
        });
        return true;
    }
    if (!result || !result.ask) {
        return true;
    }
    return askSender(composer.env.services.dialog, result);
}

patch(Composer.prototype, {
    async sendMessage(...args) {
        const thread = this.thread;
        const checked =
            !this.props.composer.message && // editing an old message
            this.props.type !== "note" &&
            thread &&
            thread.model &&
            thread.id &&
            !["discuss.channel", "mail.box"].includes(thread.model);
        if (checked && !(await mgConfirmExternalOk(this))) {
            return false;
        }
        return super.sendMessage(...args);
    },
});
