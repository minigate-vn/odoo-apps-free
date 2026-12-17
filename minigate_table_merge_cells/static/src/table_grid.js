/** @odoo-module **/
// Merge & Split Table Cells — the table arithmetic, without Odoo and without the page (tested with Node: tests/js/test_table_grid.mjs).
// A table is given as its rows: rows[i] = the cells of row i, each cell having rowSpan and colSpan (real <td>/<th> elements
// or plain objects). The same code is used by the Odoo 17 editor and by the Odoo 18–19 editor.

/** Lay out the table on a grid: slot[r][c] = the cell covering that slot; place = Map(cell → {r, c, rs, cs}). */
export function buildGrid(rows) {
    const slot = rows.map(() => []);
    const place = new Map();
    rows.forEach((cells, r) => {
        let c = 0;
        for (const cell of cells) {
            while (slot[r][c]) {
                c++;
            }
            const rs = Math.max(1, Math.min(cell.rowSpan || 1, rows.length - r));
            const cs = Math.max(1, cell.colSpan || 1);
            place.set(cell, { r, c, rs, cs });
            for (let i = r; i < r + rs; i++) {
                for (let j = c; j < c + cs; j++) {
                    slot[i][j] = cell;
                }
            }
            c += cs;
        }
    });
    return { slot, place };
}

/**
 * Can these cells be merged? They must cover a full rectangle of the grid (no hole, no cell sticking out of it) and be
 * at least two. Returns { anchor, rowSpan, colSpan, others } (others in reading order) or null.
 */
export function mergePlan(rows, selected) {
    const cells = [...new Set(selected)];
    if (cells.length < 2) {
        return null;
    }
    const { slot, place } = buildGrid(rows);
    let top = Infinity, left = Infinity, bottom = -1, right = -1;
    for (const cell of cells) {
        const p = place.get(cell);
        if (!p) {
            return null; // a cell of another table
        }
        top = Math.min(top, p.r);
        left = Math.min(left, p.c);
        bottom = Math.max(bottom, p.r + p.rs - 1);
        right = Math.max(right, p.c + p.cs - 1);
    }
    const inside = new Set(cells);
    for (let r = top; r <= bottom; r++) {
        for (let c = left; c <= right; c++) {
            if (!slot[r] || !inside.has(slot[r][c])) {
                return null; // a hole, or a cell that is not selected
            }
        }
    }
    const anchor = slot[top][left];
    const others = [...place.keys()].filter((cell) => cell !== anchor && inside.has(cell));
    return { anchor, rowSpan: bottom - top + 1, colSpan: right - left + 1, others };
}

/**
 * How to split a merged cell: for every row it covers, how many empty cells to add and before which cell of that row
 * (null = at the end of the row). Returns { cell, inserts: [{ row, before, count }] } or null when the cell is not merged.
 */
export function splitPlan(rows, cell) {
    const { place } = buildGrid(rows);
    const p = place.get(cell);
    if (!p || (p.rs === 1 && p.cs === 1)) {
        return null;
    }
    const inserts = [];
    for (let r = p.r; r < p.r + p.rs; r++) {
        const before = rows[r].find((other) => other !== cell && place.get(other).c > p.c) || null;
        inserts.push({ row: r, before, count: r === p.r ? p.cs - 1 : p.cs });
    }
    return { cell, inserts };
}

/** Rows of a <table> element as arrays of cells (only its own rows, not the ones of a table inside a cell). */
export function tableRows(table) {
    return [...table.rows].filter((tr) => tr.closest("table") === table).map((tr) => [...tr.cells]);
}

/** A cell with something worth keeping (text, picture, table…). */
export function hasContent(cell) {
    return !!(cell.textContent.trim() || cell.querySelector("img, table, iframe, video, hr, .fa, .o_file_box"));
}

/** Do the merge in the page. Contents of the other cells go to the end of the first one. Returns the first cell. */
export function applyMerge(plan) {
    const { anchor, rowSpan, colSpan, others } = plan;
    if (!hasContent(anchor) && others.some(hasContent)) {
        anchor.replaceChildren();
    }
    for (const cell of others) {
        if (hasContent(cell)) {
            // copies, not the nodes themselves: the editor of Odoo 17 undoes a change that moves a node out of its cell
            anchor.append(...[...cell.childNodes].map((node) => node.cloneNode(true)));
        }
        cell.remove();
    }
    rowSpan > 1 ? anchor.setAttribute("rowspan", rowSpan) : anchor.removeAttribute("rowspan");
    colSpan > 1 ? anchor.setAttribute("colspan", colSpan) : anchor.removeAttribute("colspan");
    return anchor;
}

/**
 * Do the split in the page. makeCell(tagName) returns a new empty cell ready for the editor (with its empty paragraph).
 * Returns the new cells.
 */
export function applySplit(plan, rowElements, makeCell) {
    const { cell, inserts } = plan;
    const made = [];
    for (const { row, before, count } of inserts) {
        const tr = rowElements[row];
        for (let i = 0; i < count; i++) {
            const fresh = makeCell(cell.tagName);
            if (cell.classList.contains("o_table_header")) {
                fresh.classList.add("o_table_header");
            }
            if (row === inserts[0].row) {
                (made.at(-1) || cell).after(fresh);
            } else {
                tr.insertBefore(fresh, before);
            }
            made.push(fresh);
        }
    }
    cell.removeAttribute("rowspan");
    cell.removeAttribute("colspan");
    return made;
}
