// Node test of static/src/table_grid.js (no browser, no Odoo).   node tests/js/test_table_grid.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const src = readFileSync(new URL("../../static/src/table_grid.js", import.meta.url), "utf8");
const G = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));
let n = 0;
const t = (name, f) => { f(); n++; console.log("ok -", name); };
// a table: text like "a b c / d e f"; "x:2c" = colSpan 2, "x:2r" = rowSpan 2
const T = (s) => s.split("/").map((row) => row.trim().split(/\s+/).map((w) => {
    const [name, sp] = w.split(":");
    return { name, rowSpan: sp?.endsWith("r") ? +sp.slice(0, -1) : 1, colSpan: sp?.endsWith("c") ? +sp.slice(0, -1) : 1 };
}));
const pick = (rows, ...names) => rows.flat().filter((c) => names.includes(c.name));
const names = (cells) => cells.map((c) => c.name).join(" ");

t("grid of a plain 3×3 table", () => {
    const rows = T("a b c / d e f / g h i");
    const { slot } = G.buildGrid(rows);
    assert.equal(slot.map((r) => names(r)).join(" / "), "a b c / d e f / g h i");
});
t("grid with merged cells already in it", () => {
    const rows = T("a:2c c / d:2r e f / h i");
    const { slot, place } = G.buildGrid(rows);
    assert.equal(slot.map((r) => names(r)).join(" / "), "a a c / d e f / d h i");
    assert.deepEqual(place.get(rows[2][0]), { r: 2, c: 1, rs: 1, cs: 1 });
});
t("merge 2×2", () => {
    const rows = T("a b c / d e f / g h i");
    const p = G.mergePlan(rows, pick(rows, "e", "b", "a", "d"));
    assert.equal(p.anchor.name, "a");
    assert.equal(p.rowSpan, 2);
    assert.equal(p.colSpan, 2);
    assert.equal(names(p.others), "b d e");
});
t("merge a row (1×3) and a column (3×1)", () => {
    const rows = T("a b c / d e f / g h i");
    assert.deepEqual([G.mergePlan(rows, pick(rows, "a", "b", "c")).colSpan, G.mergePlan(rows, pick(rows, "a", "b", "c")).rowSpan], [3, 1]);
    const col = G.mergePlan(rows, pick(rows, "c", "f", "i"));
    assert.deepEqual([col.anchor.name, col.rowSpan, col.colSpan], ["c", 3, 1]);
});
t("refuse an L shape and a single cell", () => {
    const rows = T("a b c / d e f / g h i");
    assert.equal(G.mergePlan(rows, pick(rows, "a", "b", "d")), null);
    assert.equal(G.mergePlan(rows, pick(rows, "a")), null);
    assert.equal(G.mergePlan(rows, pick(rows, "a", "c")), null); // hole in the middle
});
t("refuse a selection that cuts a merged cell", () => {
    const rows = T("a:2c c / d e f");
    assert.equal(G.mergePlan(rows, pick(rows, "a", "d")), null); // a covers columns 0–1, d only column 0
    const ok = G.mergePlan(rows, pick(rows, "a", "d", "e"));
    assert.deepEqual([ok.anchor.name, ok.rowSpan, ok.colSpan], ["a", 2, 2]);
});
t("split a cell merged across 3 columns", () => {
    const rows = T("a:3c / d e f");
    const p = G.splitPlan(rows, rows[0][0]);
    assert.deepEqual(p.inserts.map((i) => [i.row, i.before?.name ?? null, i.count]), [[0, null, 2]]);
});
t("split a cell merged down 2 rows in the middle column", () => {
    const rows = T("a b:2r c / d f / g h i");
    const p = G.splitPlan(rows, rows[0][1]);
    assert.deepEqual(p.inserts.map((i) => [i.row, i.before?.name ?? null, i.count]), [[0, "c", 0], [1, "f", 1]]);
});
t("split a 2×2 block at the end of the rows", () => {
    const rows = T("a b:2c:x / d");
    rows[0][1].rowSpan = 2;
    const p = G.splitPlan(rows, rows[0][1]);
    assert.deepEqual(p.inserts.map((i) => [i.row, i.before?.name ?? null, i.count]), [[0, null, 1], [1, null, 2]]);
});
t("nothing to split on a plain cell", () => {
    const rows = T("a b / c d");
    assert.equal(G.splitPlan(rows, rows[0][0]), null);
});
t("merge then split gives back the same grid size", () => {
    const rows = T("a b c / d e f");
    const p = G.mergePlan(rows, pick(rows, "b", "c", "e", "f"));
    // apply the plan on the data: remove the others, set the spans
    const merged = rows.map((r) => r.filter((c) => !p.others.includes(c)));
    p.anchor.rowSpan = p.rowSpan; p.anchor.colSpan = p.colSpan;
    assert.equal(G.buildGrid(merged).slot.map((r) => names(r)).join(" / "), "a b b / d b b");
    const s = G.splitPlan(merged, p.anchor);
    assert.equal(s.inserts.reduce((x, i) => x + i.count, 0), 3);
});
console.log(`${n}/${n} ok`);
