/** @odoo-module **/
// Button «bell N» in the top bar while an app with a number is open: opens the same popup as on the home menu.
import { Component, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useBus, useService } from "@web/core/utils/hooks";

export class MenuBadgeSystray extends Component {
    static template = "minigate_menu_badge.Systray";

    setup() {
        this.badges = useService("minigate_menu_badge");
        this.menu = useService("menu");
        this.badgeState = useState(this.badges.state);
        this.tick = useState({ n: 0 }); // redraw when another app is opened
        useBus(this.env.bus, "MENUS:APP-CHANGED", () => this.tick.n++);
    }

    get data() {
        this.tick.n; // eslint-disable-line no-unused-expressions
        const app = this.menu.getCurrentApp();
        return (app && this.badgeState.apps[app.xmlid]) || null;
    }

    onClick() {
        this.badges.showApp(this.menu.getCurrentApp());
    }
}

registry.category("systray").add("minigate_menu_badge.systray", { Component: MenuBadgeSystray }, { sequence: 5 });
