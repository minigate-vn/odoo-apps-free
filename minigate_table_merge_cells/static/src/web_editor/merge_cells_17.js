/** @odoo-module **/
// Merge & Split Table Cells for the editor of Odoo 17 (web_editor / OdooEditor): two commands of the editor, called by the
// two toolbar buttons of static/src/web_editor/toolbar.xml (data-call). The editor saves an undo step after each command.
import { OdooEditor } from "@web_editor/js/editor/odoo-editor/src/OdooEditor";
import { editorCommands } from "@web_editor/js/editor/odoo-editor/src/commands/commands";
import { closestElement, setCursorStart } from "@web_editor/js/editor/odoo-editor/src/utils/utils";
import { patch } from "@web/core/utils/patch";
import { applyMerge, applySplit, mergePlan, splitPlan, tableRows } from "../table_grid";

function mergeTarget(editable) {
    const selected = [...editable.querySelectorAll(".o_selected_td")];
    const table = selected.length > 1 && selected[0].closest("table");
    if (!table || selected.some((cell) => cell.closest("table") !== table)) {
        return null;
    }
    return mergePlan(tableRows(table), selected);
}

function splitTarget(editor) {
    const selected = [...editor.editable.querySelectorAll(".o_selected_td")];
    let cell;
    if (selected.length === 1) {
        cell = selected[0];
    } else if (!selected.length) {
        const sel = editor.document.getSelection();
        cell = sel && sel.anchorNode && closestElement(sel.anchorNode, "td, th");
    }
    if (!cell || !editor.editable.contains(cell) || (cell.rowSpan === 1 && cell.colSpan === 1)) {
        return null;
    }
    return splitPlan(tableRows(cell.closest("table")), cell);
}

function clearCellSelection(editor) {
    for (const cell of editor.editable.querySelectorAll(".o_selected_td")) {
        cell.classList.remove("o_selected_td");
    }
    editor.editable.querySelector(".o_selected_table")?.classList.remove("o_selected_table");
}

function placeCursor(cell) {
    const target = cell.firstElementChild || cell;
    try {
        setCursorStart(target);
    } catch {
        // an empty cell without a paragraph: leave the selection where it is
    }
}

editorCommands.mgMergeCells = (editor) => {
    const plan = mergeTarget(editor.editable);
    if (!plan) {
        return;
    }
    clearCellSelection(editor);
    placeCursor(applyMerge(plan));
};

editorCommands.mgSplitCell = (editor) => {
    const plan = splitTarget(editor);
    if (!plan) {
        return;
    }
    const table = plan.cell.closest("table");
    const rows = [...table.rows].filter((tr) => tr.closest("table") === table);
    applySplit(plan, rows, (tag) => {
        const cell = editor.document.createElement(tag.toLowerCase());
        const p = editor.document.createElement("p");
        p.append(editor.document.createElement("br"));
        cell.append(p);
        return cell;
    });
    clearCellSelection(editor);
    placeCursor(plan.cell);
};

// show each button only when it can be used
patch(OdooEditor.prototype, {
    _updateToolbar(show) {
        const result = super._updateToolbar(...arguments);
        const bar = this.toolbar;
        if (bar && this.editable) {
            const merge = bar.querySelector("#mg-merge-cells");
            const split = bar.querySelector("#mg-split-cell");
            const canMerge = !!mergeTarget(this.editable);
            const canSplit = !!splitTarget(this);
            merge?.classList.toggle("d-none", !canMerge);
            split?.classList.toggle("d-none", !canSplit);
            bar.querySelector("#mg-table-merge")?.classList.toggle("d-none", !canMerge && !canSplit);
        }
        return result;
    },
});

export const _test = { mergeTarget, splitTarget };
