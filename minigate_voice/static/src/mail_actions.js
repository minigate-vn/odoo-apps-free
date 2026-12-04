// Chatter and Discuss: «Voice typing» in the message box, «Read aloud» on every message.
import { registerComposerAction } from "@mail/core/common/composer_actions";
import { registerMessageAction } from "@mail/core/common/message_actions";
import { _t } from "@web/core/l10n/translation";

registerComposerAction("minigate-voice-typing", {
    condition: ({ store }) => Boolean(store.env.services.minigate_voice),
    icon: ({ store }) => (store.env.services.minigate_voice.state.listening ? "fa fa-stop-circle" : "fa fa-microphone"),
    name: _t("Voice typing"),
    onSelected: ({ owner, store }) => {
        const box = typeof owner.ref === "function" ? owner.ref() : null;
        store.env.services.minigate_voice.toggleListening(box);
    },
    sequence: 12,
});

registerMessageAction("minigate-read-aloud", {
    condition: ({ message, store }) => Boolean(store.env.services.minigate_voice) && !message.isEmpty,
    icon: "fa fa-volume-up",
    name: _t("Read aloud"),
    onSelected: ({ message, store }) => store.env.services.minigate_voice.speakHtml(message.body),
    sequence: 86,
});
