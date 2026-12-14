// Node test of static/src/contrast.js (no browser, no Odoo).   node tests/js/test_contrast.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const src = readFileSync(new URL("../../static/src/contrast.js", import.meta.url), "utf8");
const C = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));
const W = C.parseColor("#fff"), K = C.parseColor("black");
let n = 0;
const t = (name, f) => { f(); n++; console.log("ok -", name); };

t("parse hex, short hex, alpha hex", () => {
    assert.deepEqual(C.parseColor("#ffffff"), { r: 255, g: 255, b: 255, a: 1 });
    assert.deepEqual(C.parseColor("#FFF"), { r: 255, g: 255, b: 255, a: 1 });
    assert.equal(C.parseColor("#00000080").a.toFixed(2), "0.50");
});
t("parse rgb / rgba / space syntax / names", () => {
    assert.deepEqual(C.parseColor("rgb(255, 0, 0)"), { r: 255, g: 0, b: 0, a: 1 });
    assert.deepEqual(C.parseColor("rgba(0, 0, 0, 0)"), { r: 0, g: 0, b: 0, a: 0 });
    assert.deepEqual(C.parseColor("rgb(10 20 30 / 50%)"), { r: 10, g: 20, b: 30, a: 0.5 });
    assert.deepEqual(C.parseColor("White"), W);
    assert.equal(C.parseColor("not-a-colour"), null);
    assert.equal(C.parseColor(""), null);
});
t("contrast: black/white 21, same colour 1", () => {
    assert.equal(Math.round(C.contrast(W, K)), 21);
    assert.equal(C.contrast(W, W), 1);
});
t("white text on white is fixed to dark text", () => {
    assert.deepEqual(C.fixFor(W, W), C.DARK_TEXT);
});
t("very light grey #eee and #ccc on white are fixed", () => {
    assert.ok(C.fixFor(C.parseColor("#eeeeee"), W));
    assert.ok(C.fixFor(C.parseColor("#cccccc"), W));
});
t("readable colours are kept: #999 grey, red, blue, black", () => {
    for (const c of ["#999999", "#ff0000", "#0000ff", "#000000", "rgb(33, 37, 41)"]) {
        assert.equal(C.fixFor(C.parseColor(c), W), null, c);
    }
});
t("white text on a dark background is kept", () => {
    assert.equal(C.fixFor(W, C.parseColor("#1e1e1e")), null);
});
t("dark text on a dark screen becomes light", () => {
    assert.deepEqual(C.fixFor(K, C.parseColor("#262a36")), C.LIGHT_TEXT);
});
t("see-through text is judged as it looks", () => {
    assert.ok(C.fixFor(C.parseColor("rgba(0,0,0,0.05)"), W)); // almost transparent black on white
    assert.equal(C.fixFor(C.parseColor("rgba(0,0,0,0.8)"), W), null);
});
t("toCss", () => assert.equal(C.toCss(C.DARK_TEXT), "rgb(33, 37, 41)"));
console.log(`${n}/${n} passed`);
