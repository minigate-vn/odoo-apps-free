/** @odoo-module **/
// Popup «What's new in <app>»: one line per kind of work, where it is in the menus, click to open exactly those records.
import { Component } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { useService } from "@web/core/utils/hooks";

export class MenuBadgeDialog extends Component {
    static template = "minigate_menu_badge.Dialog";
    static components = { Dialog };
    static props = ["close", "title", "lines"];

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
