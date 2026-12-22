// Attachment Reminder: before an email goes out, ask when the text mentions an attachment but no file is attached.
// Two places: the message box under a record (Composer.sendMessage) and the full email window
// (mail.compose.message form, buttons Send / Schedule; on Odoo 18 a Send / Send later widget). Log notes, Discuss channels and mass emails are never checked.
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { Composer } from "@mail/core/common/composer";
import { FormController } from "@web/views/form/form_controller";
import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";

/** The phrase that mentions an attachment, or false. Any error → false: this app must never stop an email. */
async function mentionedPhrase(body) {
    if (!body || !String(body).trim()) {
        return false;
    }
    try {
        return await rpc("/web/dataset/call_kw/res.users/mg_attachment_reminder_check", {
            model: "res.users",
            method: "mg_attachment_reminder_check",
            args: [String(body)],
            kwargs: {},
        });
    } catch {
        return false;
    }
}

/** Ask the sender. Resolves true = send anyway, false = go back. */
function askSender(dialogService, phrase) {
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
                title: _t("No file attached"),
                body: _t(
                    "Your message says \"%(phrase)s\", but no file is attached. Do you want to send it anyway?",
                    { phrase }
                ),
                confirmLabel: _t("Send anyway"),
                cancelLabel: _t("Go back"),
                confirm: () => answer(true),
                cancel: () => answer(false),
            },
            { onClose: () => answer(false) }
        );
    });
}

/** true = go on with sending. */
export async function mgAttachmentReminderOk(env, body, hasFiles) {
    if (hasFiles) {
        return true;
    }
    const phrase = await mentionedPhrase(body);
    if (!phrase) {
        return true;
    }
    return askSender(env.services.dialog, phrase);
}

patch(Composer.prototype, {
    async sendMessage(...args) {
        const composer = this.props.composer;
        const thread = this.thread;
        const checked =
            !composer.message && // editing an old message
            this.props.type !== "note" &&
            thread &&
            thread.model &&
            thread.id &&
            !["discuss.channel", "mail.box"].includes(thread.model);
        if (checked) {
            const body = composer.composerHtml ?? composer.text ?? composer.textInputContent ?? "";
            const hasFiles = (composer.attachments || []).length > 0;
            if (!(await mgAttachmentReminderOk(this.env, body, hasFiles))) {
                return false;
            }
        }
        return super.sendMessage(...args);
    },
});

/** The full email window: true = go on with sending. */
async function emailWindowOk(env, record) {
    const data = record.data;
    if (data.subtype_is_log || data.composition_mode === "mass_mail" || data.composition_batch) {
        return true;
    }
    const files = data.attachment_ids;
    const hasFiles = Boolean(files && (files.count || (files.records || []).length));
    return mgAttachmentReminderOk(env, data.body, hasFiles);
}

patch(FormController.prototype, {
    async beforeExecuteActionButton(clickParams) {
        if (
            this.props.resModel === "mail.compose.message" &&
            ["action_send_mail", "action_schedule_message"].includes(clickParams.name) &&
            !(await emailWindowOk(this.env, this.model.root))
        ) {
            return false;
        }
        return super.beforeExecuteActionButton(...arguments);
    },
});

// Odoo 18 only: in the email window of one document, Send and Send later are a small widget, not form buttons.
const sendDropdown = registry.category("view_widgets").get("mail_composer_send_dropdown", null);
if (sendDropdown) {
    patch(sendDropdown.component.prototype, {
        async onClickSend() {
            if (!(await emailWindowOk(this.env, this.props.record))) {
                return;
            }
            return super.onClickSend(...arguments);
        },
        async onClickSendLater() {
            if (!(await emailWindowOk(this.env, this.props.record))) {
                return;
            }
            return super.onClickSendLater(...arguments);
        },
    });
}
