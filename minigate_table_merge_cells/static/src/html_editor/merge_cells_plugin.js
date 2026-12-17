// Merge & Split Table Cells for the editor of Odoo 18 and 19 (html_editor): two buttons in the toolbar when table cells are
// selected, and «Split cell» in the / menu when the cursor is in a merged cell. Undo (Ctrl+Z) works: every change is one step.
import { Plugin } from "@html_editor/plugin";
import { MAIN_PLUGINS } from "@html_editor/plugin_sets";
import { closestElement } from "@html_editor/utils/dom_traversal";
import { withSequence } from "@html_editor/utils/resource";
import { _t } from "@web/core/l10n/translation";
import { TablePlugin } from "@html_editor/main/table/table_plugin";
import { patch } from "@web/core/utils/patch";
import { applyMerge, applySplit, mergePlan, splitPlan, tableRows } from "../table_grid";

export class MgTableMergeCellsPlugin extends Plugin {
    static id = "mgTableMergeCells";
    static dependencies = ["selection", "history", "baseContainer"];
    resources = {
        user_commands: [
            {
                id: "mgMergeTableCells",
                title: _t("Merge cells"),
                description: _t("Merge the selected table cells into one"),
                icon: "fa-object-group",
                run: () => this.mergeCells(),
                isAvailable: () => !!this.mergeTarget(),
            },
            {
                id: "mgSplitTableCell",
                title: _t("Split cell"),
                description: _t("Split a merged table cell back into single cells"),
                icon: "fa-object-ungroup",
                run: () => this.splitCell(),
                isAvailable: () => !!this.splitTarget(),
            },
        ],
        toolbar_groups: withSequence(36, { id: "mg_table_merge" }),
        toolbar_items: [
            { id: "mg_merge_cells", groupId: "mg_table_merge", commandId: "mgMergeTableCells", isAvailable: () => !!this.mergeTarget() },
            { id: "mg_split_cell", groupId: "mg_table_merge", commandId: "mgSplitTableCell", isAvailable: () => !!this.splitTarget() },
        ],
        powerbox_items: [{ categoryId: "structure", commandId: "mgSplitTableCell" }],
    };

    /** The plan to merge the selected cells, or null (fewer than 2 cells, not a full rectangle, two tables…). */
    mergeTarget() {
        const selected = [...this.editable.querySelectorAll(".o_selected_td")];
        const table = selected.length > 1 && selected[0].closest("table");
        if (!table || selected.some((cell) => cell.closest("table") !== table)) {
            return null;
        }
        return mergePlan(tableRows(table), selected);
    }

    /** The plan to split the merged cell that holds the cursor (or is the only selected cell), or null. */
    splitTarget() {
        const selected = [...this.editable.querySelectorAll(".o_selected_td")];
        let cell;
        if (selected.length === 1) {
            cell = selected[0];
        } else if (!selected.length) {
            const { anchorNode } = this.dependencies.selection.getEditableSelection();
            cell = anchorNode && closestElement(anchorNode, "td, th");
        }
        if (!cell || !this.editable.contains(cell) || (cell.rowSpan === 1 && cell.colSpan === 1)) {
            return null;
        }
        const table = cell.closest("table");
        return splitPlan(tableRows(table), cell);
    }

    mergeCells() {
        const plan = this.mergeTarget();
        if (!plan) {
            return;
        }
        for (const cell of this.editable.querySelectorAll(".o_selected_td")) {
            cell.classList.remove("o_selected_td");
        }
        const cell = applyMerge(plan);
        this.dependencies.selection.setCursorStart(cell.firstElementChild || cell);
        this.dependencies.history.addStep();
    }

    splitCell() {
        const plan = this.splitTarget();
        if (!plan) {
            return;
        }
        const table = plan.cell.closest("table");
        const rows = [...table.rows].filter((tr) => tr.closest("table") === table);
        applySplit(plan, rows, (tag) => {
            const cell = this.document.createElement(tag.toLowerCase());
            cell.append(this.dependencies.baseContainer.createBaseContainer());
            return cell;
        });
        for (const cell of this.editable.querySelectorAll(".o_selected_td")) {
            cell.classList.remove("o_selected_td");
        }
        this.dependencies.selection.setCursorStart(plan.cell.firstElementChild || plan.cell);
        this.dependencies.history.addStep();
    }
}

MAIN_PLUGINS.push(MgTableMergeCellsPlugin);

// Odoo 18 turns every merged cell back into single cells each time the text is checked (it had no merge button).
// With this app merged cells are wanted, so they are kept as they are.
patch(TablePlugin.prototype, {
    populateTableSpans(root) {
        return root;
    },
});
