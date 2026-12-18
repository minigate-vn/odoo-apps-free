// «Forward» in the actions of a message (hover a message), only in Discuss channels and chats.
import { _t } from "@web/core/l10n/translation";
import { messageActionsRegistry } from "@mail/core/common/message_actions";
import { MgForwardDialog } from "./forward_dialog";

function canForward(message, thread) {
    const type = message.message_type;
    return !!thread && thread.model === "discuss.channel" && type === "comment" && !message.isEmpty;
}

function openForward(env, message, thread) {
    env.services.dialog.add(MgForwardDialog, { channelId: thread.id, messageId: message.id });
}

messageActionsRegistry.add("mg-forward", {
    condition: (component) => canForward(component.props.message, component.props.thread),
    icon: "fa fa-share",
    title: _t("Forward"),
    onClick: (component) => openForward(component.env, component.props.message, component.props.thread),
    sequence: 75,
});
