/** @odoo-module **/
// Readable Incoming Emails — colour maths only. No Odoo import, so the same file is tested with Node
// (tests/js/test_contrast.mjs). Contrast follows the WCAG 2 formula (1:1 = invisible, 21:1 = black on white).

/** Text is changed only when it is this hard to read (below 2:1 — e.g. #bbb on white is 1.9:1, #999 is 2.8:1). */
export const MIN_RATIO = 2;
/** Colours used instead of a faint one. */
export const DARK_TEXT = { r: 33, g: 37, b: 41, a: 1 }; // #212529
export const LIGHT_TEXT = { r: 248, g: 249, b: 250, a: 1 }; // #f8f9fa

const NAMES = {
    white: "#ffffff", black: "#000000", transparent: "rgba(0,0,0,0)", whitesmoke: "#f5f5f5", snow: "#fffafa",
    ivory: "#fffff0", ghostwhite: "#f8f8ff", gainsboro: "#dcdcdc", lightgray: "#d3d3d3", lightgrey: "#d3d3d3",
    silver: "#c0c0c0", gray: "#808080", grey: "#808080", red: "#ff0000", blue: "#0000ff", navy: "#000080",
    yellow: "#ffff00", lightyellow: "#ffffe0", beige: "#f5f5dc", linen: "#faf0e6", mintcream: "#f5fffa",
    azure: "#f0ffff", aliceblue: "#f0f8ff", honeydew: "#f0fff0", seashell: "#fff5ee", floralwhite: "#fffaf0",
};

/** "#fff", "#ffffff", "#ffffff80", "rgb(1, 2, 3)", "rgba(1,2,3,0.5)", "rgb(1 2 3 / 50%)", "white" → {r,g,b,a} or null. */
export function parseColor(text) {
    if (!text) {
        return null;
    }
    let s = String(text).trim().toLowerCase();
    if (NAMES[s]) {
        s = NAMES[s];
    }
    let m = s.match(/^#([0-9a-f]{3,8})$/);
    if (m) {
        let h = m[1];
        if (h.length === 3 || h.length === 4) {
            h = [...h].map((c) => c + c).join("");
        }
        if (h.length !== 6 && h.length !== 8) {
            return null;
        }
        const n = (i) => parseInt(h.slice(i, i + 2), 16);
        return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
    }
    m = s.match(/^rgba?\(\s*([^)]+)\)$/);
    if (!m) {
        return null;
    }
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) {
        return null;
    }
    const chan = (p) => (p.endsWith("%") ? (parseFloat(p) * 255) / 100 : parseFloat(p));
    const alpha = parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    const c = { r: chan(parts[0]), g: chan(parts[1]), b: chan(parts[2]), a: alpha };
    return [c.r, c.g, c.b, c.a].some((v) => Number.isNaN(v)) ? null : c;
}

/** Relative luminance, 0 (black) … 1 (white). */
export function luminance(c) {
    const lin = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

/** Contrast ratio between two opaque colours, 1 … 21. */
export function contrast(a, b) {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** A see-through colour painted over an opaque one. */
export function blend(top, under) {
    const a = top.a === undefined ? 1 : top.a;
    return {
        r: top.r * a + under.r * (1 - a),
        g: top.g * a + under.g * (1 - a),
        b: top.b * a + under.b * (1 - a),
        a: 1,
    };
}

/** The readable text colour for this background: dark on light, light on dark. */
export function readableOn(bg) {
    return contrast(DARK_TEXT, bg) >= contrast(LIGHT_TEXT, bg) ? DARK_TEXT : LIGHT_TEXT;
}

/** null when the text can be read; otherwise the colour to use instead. */
export function fixFor(text, bg) {
    const fg = text.a < 1 ? blend(text, bg) : text;
    return contrast(fg, bg) < MIN_RATIO ? readableOn(bg) : null;
}

export function toCss(c) {
    return `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})`;
}
