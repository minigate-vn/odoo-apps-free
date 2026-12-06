import { registry } from "@web/core/registry";
import { patch } from "@web/core/utils/patch";
import { session } from "@web/session";
import { FormController } from "@web/views/form/form_controller";
import { KanbanController } from "@web/views/kanban/kanban_controller";
import { KanbanRecord } from "@web/views/kanban/kanban_record"; // odoo20-only
import { exportAllItem } from "@web/views/list/export_all/export_all";
import { ListController } from "@web/views/list/list_controller";

// Hide «Delete», the Print menu and «Export» for users in the matching group of minigate_hide_buttons.
// The server sends the user's choices in the session (models/ir_http.py), read when the page loads.
// One object per class: patch() binds «super» to the object it gets, so a shared object would mix the classes.
const hideButtons = () => ({
    setup() {
        super.setup(...arguments);
        const hide = session.mg_hide_buttons || {};
        this.mgHide = { delete: Boolean(hide.delete), print: Boolean(hide.print), export: Boolean(hide.export) };
        // the list sets isExportEnable itself once it knows the user's rights: keep its value, answer «no» if hidden
        let exportEnable = this.isExportEnable;
        Object.defineProperty(this, "isExportEnable", {
            configurable: true,
            get: () => Boolean(exportEnable) && !this.mgHide.export,
            set: (value) => {
                exportEnable = value;
            },
        });
        // kanban cards (and the views' own checks) read archInfo.activeActions.delete for their «Delete» item
        const archInfo = this.archInfo || this.props.archInfo;
        if (this.mgHide.delete && archInfo?.activeActions) {
            archInfo.activeActions.delete = false;
        }
    },
    get actionMenuItems() {
        const items = super.actionMenuItems;
        if (!items) {
            return items;
        }
        const hidden = new Set([
            ...(this.mgHide.delete ? ["delete"] : []),
            ...(this.mgHide.export ? ["export"] : []),
        ]);
        return {
            ...items,
            action: (items.action || []).filter((item) => !hidden.has(item.key)),
            print: this.mgHide.print ? [] : items.print,
        };
    },
});

patch(ListController.prototype, hideButtons());
patch(FormController.prototype, hideButtons());
patch(KanbanController.prototype, hideButtons());

// «Export All» in the gear menu of lists (shown when no line is selected)
registry.category("cogMenu").add(
    "export-all-menu",
    {
        ...exportAllItem,
        isDisplayed: async (env) => !session.mg_hide_buttons?.export && (await exportAllItem.isDisplayed(env)),
    },
    { sequence: 10, force: true }
);

// odoo20-only-start: Odoo 20 cards build their «Delete» item from a copy of the view settings
patch(KanbanRecord.prototype, {
    createWidget(props) {
        super.createWidget(props);
        if (session.mg_hide_buttons?.delete) {
            this.dataState.widget.deletable = false;
        }
    },
});
// odoo20-only-end
