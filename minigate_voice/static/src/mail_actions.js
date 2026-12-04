/** @odoo-module **/
// Chatter and Discuss: «Read aloud» on every message. (Voice typing in the message box: the microphone
// button in the top bar types into it.)
import { messageActionsRegistry } from "@mail/core/common/message_actions";
import { _t } from "@web/core/l10n/translation";

messageActionsRegistry.add("minigate-read-aloud", {
    condition: (component) => Boolean(component.env.services.minigate_voice) && !component.props.message.isEmpty,
    icon: "fa-volume-up",
    title: _t("Read aloud"),
    onClick: (component) => component.env.services.minigate_voice.speakHtml(component.props.message.body),
    sequence: 86,
});
