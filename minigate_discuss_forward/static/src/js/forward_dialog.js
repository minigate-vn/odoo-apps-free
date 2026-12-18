// The Forward dialog: tick the messages to forward (the clicked one is ticked already, at most 50), choose a colleague or
// a channel, press Forward. Everything is done by the server (mail.message.mg_forward) with the user's own rights.
import { Component, onWillStart, proxy, t, useProps } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks";

export const MAX_MESSAGES = 50;

export class MgForwardDialog extends Component {
    static template = "minigate_discuss_forward.ForwardDialog";
    static components = { Dialog };
    props = useProps({ channelId: t.number(), messageId: t.number(), close: t.function() });   // Owl 3

    setup() {
        this.orm = useService("orm");
        this.notification = useService("notification");
        this.max = MAX_MESSAGES;
        const state = { messages: [], selected: [this.props.messageId], search: "", targets: [], target: null, busy: false };
        this.state = proxy(state);
        onWillStart(async () => {
            this.state.messages = await this.orm.call("mail.message", "mg_forward_candidates", [this.props.channelId, this.props.messageId]);
            await this.loadTargets();
        });
    }

    async loadTargets() {
        const search = this.state.search;
        const targets = await this.orm.call("mail.message", "mg_forward_targets", [search]);
        if (search === this.state.search) {
            this.state.targets = targets;
        }
    }

    onSearch(ev) {
        this.state.search = ev.target.value;
        this.loadTargets();
    }

    isSelected(id) {
        return this.state.selected.includes(id);
    }

    toggle(id) {
        const i = this.state.selected.indexOf(id);
        if (i >= 0) {
            this.state.selected.splice(i, 1);
        } else if (this.state.selected.length < this.max) {
            this.state.selected.push(id);
        }
    }

    choose(target) {
        this.state.target = target;
    }

    isChosen(target) {
        return this.state.target && this.state.target.type === target.type && this.state.target.id === target.id;
    }

    get dialogTitle() {
        return _t("Forward messages");
    }

    get canForward() {
        return !this.state.busy && this.state.selected.length > 0 && !!this.state.target;
    }

    get forwardLabel() {
        return this.state.selected.length > 1
            ? _t("Forward %s messages", this.state.selected.length)
            : _t("Forward");
    }

    async forward() {
        if (!this.canForward) {
            return;
        }
        this.state.busy = true;
        try {
            const res = await this.orm.call("mail.message", "mg_forward", [this.state.selected, this.state.target.type, this.state.target.id]);
            this.notification.add(_t("Forwarded to %s", res.name), { type: "success" });
            this.props.close();
        } finally {
            this.state.busy = false;
        }
    }
}
