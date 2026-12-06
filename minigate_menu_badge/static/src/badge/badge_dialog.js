// Popup «What's new in <app>»: one line per kind of work, where it is in the menus, click to open exactly those records.
import { Component, t, useProps } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { useService } from "@web/core/utils/hooks";

export class MenuBadgeDialog extends Component {
    static template = "minigate_menu_badge.Dialog";
    static components = { Dialog };
    props = useProps({ close: t.function(), title: t.string(), lines: t.array() });

    setup() {
        this.badges = useService("minigate_menu_badge");
    }

    async open(line) {
        this.props.close();
        await this.badges.open(line);
    }

    async openGuide() {
        this.props.close();
        await this.badges.openGuide();
    }
}
