/** @odoo-module **/
// Readable Incoming Emails — when a message is shown (chatter, Discuss, chat window), text that is almost
// invisible on its real background gets a readable colour. Only the screen changes, never the stored email.
// Plain DOM + MutationObserver, so the same file runs on Odoo 17, 18, 19 and 20.
// Odoo 17–20 draw a received email inside a «shadow root» of the message body (its own little page):
// we look inside it too, and watch it, because Odoo redraws it (translation, search highlight) without the page noticing.
import { session } from "@web/session";
import { fixFor, parseColor, toCss } from "./contrast";

const BODY = "o-mail-Message-body"; // class of a message body in Odoo 17–20
const MARK = "data-mg-rie"; // set on every element whose colour we changed
const WHITE = { r: 255, g: 255, b: 255, a: 1 };

/** The administrator can switch the app off in Settings (flag sent with the session). */
function enabled() {
    return session.mg_readable_emails !== false;
}

/** Parent element, stepping out of a shadow root to the element that holds it. */
function up(node) {
    if (node.parentElement) {
        return node.parentElement;
    }
    const root = node.getRootNode && node.getRootNode();
    return root && root.host ? root.host : null;
}

/** The colour really behind an element: the first solid background going up. null = a picture is behind it. */
function backgroundOf(el) {
    for (let node = el; node && node.nodeType === 1; node = up(node)) {
        const cs = getComputedStyle(node);
        if (cs.backgroundImage && cs.backgroundImage !== "none") {
            return null; // text over a picture: we cannot measure it, leave it alone
        }
        const c = parseColor(cs.backgroundColor);
        if (c && c.a >= 0.5) {
            return { r: c.r, g: c.g, b: c.b, a: 1 };
        }
    }
    return WHITE; // nothing painted: the page itself is white
}

function hasOwnText(el) {
    for (const n of el.childNodes) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
            return true;
        }
    }
    return false;
}

const watched = new WeakSet();

/** Every element of a message body, including those inside the shadow root of an email. */
function elementsOf(body) {
    const out = [];
    const walk = (root) => {
        for (const el of root.querySelectorAll("*")) {
            out.push(el);
            if (el.shadowRoot) {
                watchShadow(el.shadowRoot, body);
                walk(el.shadowRoot);
            }
        }
    };
    out.push(body);
    walk(body);
    return out;
}

/** Check one message body. Returns how many elements got a new colour. */
export function fixMessageBody(body) {
    if (!enabled() || body.closest("[contenteditable='true']")) {
        return 0; // switched off, or inside an editor: never touch what the user is typing
    }
    let changed = 0;
    for (const el of elementsOf(body)) {
        if (!hasOwnText(el) || el.hasAttribute(MARK)) {
            continue;
        }
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.fontSize) < 5 || parseFloat(cs.opacity) < 0.1) {
            continue; // hidden on purpose (e.g. the 1px «preheader» of newsletters): keep it hidden
        }
        const text = parseColor(cs.color);
        const bg = text && backgroundOf(el);
        const better = bg && fixFor(text, bg);
        if (better) {
            el.style.setProperty("color", toCss(better), "important");
            el.setAttribute(MARK, "1");
            changed++;
        }
    }
    return changed;
}

// ---- watch the page for message bodies (new ones, and ones that are drawn again) --------------------------
const waiting = new Set();
let timer = null;

function flush() {
    timer = null;
    for (const body of waiting) {
        if (body.isConnected) {
            fixMessageBody(body);
        }
    }
    waiting.clear();
}

function schedule() {
    if (waiting.size && !timer) {
        timer = setTimeout(flush, 60); // let Owl finish drawing, then check once
    }
}

/** Odoo fills and refills the shadow root of an email by itself: check the body again when it does. */
function watchShadow(shadowRoot, body) {
    if (watched.has(shadowRoot)) {
        return;
    }
    watched.add(shadowRoot);
    new MutationObserver(() => {
        waiting.add(body);
        schedule();
    }).observe(shadowRoot, { childList: true, subtree: true });
}

function collect(node) {
    if (node.nodeType !== 1) {
        node = node.parentElement;
        if (!node) {
            return;
        }
    }
    if (node.classList.contains(BODY)) {
        waiting.add(node);
    } else {
        const inside = node.parentElement && node.parentElement.closest(`.${BODY}`);
        if (inside) {
            waiting.add(inside);
        }
    }
    for (const body of node.getElementsByClassName(BODY)) {
        waiting.add(body);
    }
}

function start() {
    if (!enabled()) {
        return;
    }
    collect(document.body);
    new MutationObserver((mutations) => {
        for (const m of mutations) {
            for (const n of m.addedNodes) {
                collect(n);
            }
        }
        schedule();
    }).observe(document.body, { childList: true, subtree: true });
    flush();
}

if (document.body) {
    start();
} else {
    document.addEventListener("DOMContentLoaded", start);
}
