/** @odoo-module **/
// Top bar: microphone (speak into the last text box), speaker (read the selection or the text box) and settings.
import { Component, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

export class VoiceSystray extends Component {
    static template = "minigate_voice.Systray";

    setup() {
        this.voice = useService("minigate_voice");
        this.action = useService("action");
        this.ui = useState({ open: false });
        this.voiceState = useState(this.voice.state);
    }
    get state() {
        return this.voiceState;
    }
    get browserMode() {
        return Boolean(this.state.engine) && this.state.readWith === "browser";
    }
    get voicesForLang() {
        const code = this.voice.lang().slice(0, 2).toLowerCase();
        const list = this.browserMode ? this.state.browserVoices : this.state.voices;
        return list.filter((v) => v.lang.slice(0, 2).toLowerCase() === code || v.lang.toLowerCase().startsWith("vi"));
    }
    get chosenVoice() {
        return this.browserMode ? this.state.browserVoiceURI : this.state.voiceURI;
    }
    get autoVoiceLabel() {
        if (this.state.engine && !this.browserMode) {
            return this.state.defaultVoice;
        }
        return this.voicesForLang[0]?.name || "";
    }
    /** No human-sounding browser voice for the language: tell where to find one. */
    get naturalHint() {
        const list = this.state.engine ? this.state.browserVoices : this.state.voices;
        const code = this.voice.lang().slice(0, 2).toLowerCase();
        return !list.some((v) => v.natural && v.lang.slice(0, 2).toLowerCase() === code);
    }
    openGuide() {
        this.ui.open = false;
        this.action.doAction("minigate_voice.action_guide");
    }
    togglePanel() {
        this.ui.open = !this.ui.open;
    }
    // keep the focus (and the cursor) in the text box when a button is pressed
    keepFocus(ev) {
        ev.preventDefault();
    }
}

registry.category("systray").add("minigate_voice.systray", { Component: VoiceSystray }, { sequence: 27 });
