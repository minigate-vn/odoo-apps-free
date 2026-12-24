/** @odoo-module **/
// Menu Badges for web_responsive — in-app Guide, MINIGATE guide frame 1.1 (22/12/2026: more languages, Arabic right to left).
// Chapter → Topic → Task, step cards with numbered pictures, search, print, language switch.
// Drawn with plain DOM so the same file runs on Odoo 17, 18, 19 and 20. Text and pictures: content.js + static/guide/<lang>/.
// Languages: en and vi always; es, pt_BR, fr, de, id, ar when content.js has them (UI.title.<lang>). A text missing in a
// language shows the English one, a picture missing in a language shows the English picture.
import { Component, onMounted, onWillUnmount, xml } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { GUIDE, ROLES, UI } from "./content";
import { ICONS } from "./icons";

const MOD = "minigate_menu_badge_web_responsive";
const IMG = `/${MOD}/static/guide/`;
const KEY = `${MOD}.guide.lang`;

// every language the frame knows, in the order of the switch
const LANGS = [["en", "English"], ["vi", "Tiếng Việt"], ["es", "Español"], ["pt_BR", "Português (Brasil)"],
    ["fr", "Français"], ["de", "Deutsch"], ["id", "Bahasa Indonesia"], ["ar", "العربية"]];
const RTL = new Set(["ar"]);
// words of the frame itself, so a module only has to translate its own text (content.js wins when it has the word)
const FRAME = {
    sub: { es: "Capítulo → Tema → Tarea", pt_BR: "Capítulo → Tópico → Tarefa", fr: "Chapitre → Rubrique → Tâche", de: "Kapitel → Thema → Aufgabe", id: "Bab → Topik → Tugas", ar: "الفصل ← الموضوع ← المهمة" },
    search: { es: "Buscar: …", pt_BR: "Pesquisar: …", fr: "Rechercher : …", de: "Suchen: …", id: "Cari: …", ar: "بحث: …" },
    print: { es: "Imprimir esta página", pt_BR: "Imprimir esta página", fr: "Imprimer cette page", de: "Diese Seite drucken", id: "Cetak halaman ini", ar: "طباعة هذه الصفحة" },
    langTip: { es: "Cambiar el idioma de esta guía", pt_BR: "Mudar o idioma deste guia", fr: "Changer la langue de ce guide", de: "Sprache dieser Anleitung ändern", id: "Ganti bahasa panduan ini", ar: "تغيير لغة هذا الدليل" },
    chapter: { es: "Capítulo", pt_BR: "Capítulo", fr: "Chapitre", de: "Kapitel", id: "Bab", ar: "الفصل" },
    topic: { es: "Tema", pt_BR: "Tópico", fr: "Rubrique", de: "Thema", id: "Topik", ar: "الموضوع" },
    task: { es: "Tarea", pt_BR: "Tarefa", fr: "Tâche", de: "Aufgabe", id: "Tugas", ar: "المهمة" },
    step: { es: "Paso", pt_BR: "Passo", fr: "Étape", de: "Schritt", id: "Langkah", ar: "الخطوة" },
    sections: { es: "temas", pt_BR: "tópicos", fr: "rubriques", de: "Themen", id: "topik", ar: "مواضيع" },
    foot: { es: "Esta guía forma parte de la aplicación y funciona sin internet.", pt_BR: "Este guia faz parte do aplicativo e funciona sem internet.", fr: "Ce guide fait partie de l’application et fonctionne sans internet.", de: "Diese Anleitung ist Teil der App und funktioniert ohne Internet.", id: "Panduan ini bagian dari aplikasi dan bisa dibuka tanpa internet.", ar: "هذا الدليل جزء من التطبيق ويعمل دون إنترنت." },
    results: { es: "resultados", pt_BR: "resultados", fr: "résultats", de: "Treffer", id: "hasil", ar: "نتائج" },
    who: { es: "Quién:", pt_BR: "Quem:", fr: "Qui :", de: "Wer:", id: "Siapa:", ar: "من يقوم بها:" },
    inChapter: { es: "En este capítulo", pt_BR: "Neste capítulo", fr: "Dans ce chapitre", de: "In diesem Kapitel", id: "Di bab ini", ar: "في هذا الفصل" },
    inTopic: { es: "Tareas de este tema", pt_BR: "Tarefas deste tópico", fr: "Tâches de cette rubrique", de: "Aufgaben in diesem Thema", id: "Tugas di topik ini", ar: "مهام هذا الموضوع" },
    prev: { es: "← Anterior", pt_BR: "← Anterior", fr: "← Précédent", de: "← Zurück", id: "← Sebelumnya", ar: "السابق →" },
    next: { es: "Siguiente →", pt_BR: "Próximo →", fr: "Suivant →", de: "Weiter →", id: "Berikutnya →", ar: "← التالي" },
    noResult: { es: "No se encontró nada. Pruebe una palabra más corta.", pt_BR: "Nada encontrado. Tente uma palavra mais curta.", fr: "Aucun résultat. Essayez un mot plus court.", de: "Nichts gefunden. Versuchen Sie ein kürzeres Wort.", id: "Tidak ditemukan. Coba kata yang lebih pendek.", ar: "لم يُعثر على شيء. جرّب كلمة أقصر." },
};
const FRAME_ROLES = {
    all: { es: "Todos", pt_BR: "Todos", fr: "Tout le monde", de: "Alle", id: "Semua orang", ar: "الجميع" },
    user: { es: "Personal", pt_BR: "Equipe", fr: "Personnel", de: "Mitarbeitende", id: "Staf", ar: "الموظفون" },
    manager: { es: "Responsable", pt_BR: "Gestor", fr: "Responsable", de: "Leitung", id: "Manajer", ar: "المدير" },
    admin: { es: "Administrador", pt_BR: "Administrador", fr: "Administrateur", de: "Administrator", id: "Administrator", ar: "المسؤول" },
};
for (const [k, v] of Object.entries(FRAME)) UI[k] = Object.assign({}, v, UI[k] || {});
for (const [k, v] of Object.entries(FRAME_ROLES)) ROLES[k] = Object.assign({}, v, ROLES[k] || {});
// languages this module's content.js really has
const AVAIL = LANGS.filter(([code]) => code === "en" || (UI.title && UI.title[code] != null));
// Odoo language code (vi_VN, pt_BR, es_ES, ar_001…) → a guide language this module has, else English
function guideLang(code) {
    const c = String(code || "");
    const want = c.startsWith("pt") ? "pt_BR" : c.slice(0, 2).toLowerCase();
    return AVAIL.some(([l]) => l === want) ? want : "en";
}

function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// marks inside the text: **bold**, `code`, [[Menu › Sub menu]], ((1)) = number of a mark on the picture
function fmt(text) {
    return esc(text)
        .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
        .replace(/`(.+?)`/g, "<code>$1</code>")
        .replace(/\[\[(.+?)\]\]/g, '<span class="g-path">$1</span>')
        .replace(/\(\((\d+)\)\)/g, '<span class="g-dot">$1</span>');
}
// icons are drawn from our own copy (Lucide, ISC) — Odoo 17–20 do not all ship the same icon font
function ic(name, cls = "") {
    const body = ICONS[name] || ICONS["file-text"] || "";
    return `<svg class="g-ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
// the language the person uses Odoo in (Odoo 17–20 keep it in different places)
function odooLang() {
    try {
        const mods = window.odoo && window.odoo.loader && window.odoo.loader.modules;
        const u = mods && mods.get("@web/core/user");
        if (u && u.user && u.user.lang) return u.user.lang;
        const se = mods && mods.get("@web/session");
        if (se && se.session && se.session.user_context && se.session.user_context.lang) return se.session.user_context.lang;
    } catch (e) { /* fall through */ }
    return document.documentElement.getAttribute("lang") || "en";
}
const norm = (x) => String(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

class GuideApp {
    constructor(root) {
        this.root = root;
        const saved = window.localStorage.getItem(KEY);
        this.lang = saved && AVAIL.some(([l]) => l === saved) ? saved : guideLang(odooLang());
        this.at = { ch: null, sec: null, task: null };   // where the reader is; all null = cover
        this.query = "";
        this.open = {};
        this.onClick = this.onClick.bind(this);
        this.onInput = this.onInput.bind(this);
        this.onKey = this.onKey.bind(this);
        root.addEventListener("click", this.onClick);
        root.addEventListener("input", this.onInput);
        root.addEventListener("change", (ev) => {
            if (ev.target.matches("select[data-act=lang]")) this.setLang(ev.target.value);
        });
        document.addEventListener("keydown", this.onKey);
        // a picture missing in this language → the English one; missing there too → hide the frame
        root.addEventListener("error", (ev) => {
            const img = ev.target;
            if (!img || img.tagName !== "IMG" || !img.closest(".g-fig")) return;
            if (img.dataset.fallback && img.getAttribute("src") !== img.dataset.fallback) img.src = img.dataset.fallback;
            else img.closest(".g-fig").classList.add("g-fig-missing");
        }, true);
        this.render();
    }
    destroy() { document.removeEventListener("keydown", this.onKey); }
    t(v) {
        if (v == null) return "";
        if (typeof v === "string" || Array.isArray(v)) return v;
        return v[this.lang] != null ? v[this.lang] : v.en;
    }
    // ------------------------------------------------------------------ where things are
    find(chId, secId, taskId) {
        const ch = GUIDE.find((c) => c.id === chId) || null;
        const sec = ch && secId ? (ch.sections || []).find((s) => s.id === secId) || null : null;
        const task = sec && taskId ? (sec.tasks || []).find((k) => k.id === taskId) || null : null;
        return { ch, sec, task };
    }
    code(ch, sec, task) {
        const parts = [GUIDE.indexOf(ch) + 1];
        if (sec) parts.push(ch.sections.indexOf(sec) + 1);
        if (task) parts.push(sec.tasks.indexOf(task) + 1);
        return parts.join(".");
    }
    // every page that has text, in reading order (for previous / next and search)
    pages() {
        const all = [];
        GUIDE.forEach((ch) => (ch.sections || []).forEach((sec) => {
            if (sec.tasks && sec.tasks.length) sec.tasks.forEach((task) => all.push({ ch, sec, task }));
            else all.push({ ch, sec, task: null });
        }));
        return all;
    }
    link(p, inner, cls = "") {
        return `<a class="${cls}" data-act="go" data-ch="${p.ch.id}" data-sec="${p.sec ? p.sec.id : ""}" data-task="${p.task ? p.task.id : ""}">${inner}</a>`;
    }
    // ------------------------------------------------------------------ events
    onKey(ev) {
        const z = this.root.querySelector(".g-zoom");
        if (ev.key === "Escape" && z) z.remove();
    }
    onInput(ev) {
        if (ev.target.matches(".g-search input")) {
            this.query = ev.target.value;
            this.renderMain();
        }
    }
    onClick(ev) {
        const el = ev.target.closest("[data-act]");
        if (!el) return;
        const act = el.dataset.act;
        if (act === "lang") {
            if (el.tagName !== "SELECT") this.setLang(el.dataset.lang);
        } else if (act === "home") {
            this.at = { ch: null, sec: null, task: null }; this.query = ""; this.render();
        } else if (act === "go") {
            this.go(el.dataset.ch, el.dataset.sec || null, el.dataset.task || null);
        } else if (act === "fold") {
            this.open[el.dataset.id] = !this.open[el.dataset.id];
            this.renderTree();
        } else if (act === "zoom") {
            const box = document.createElement("div");
            box.className = "g-zoom"; box.dataset.act = "unzoom";
            box.innerHTML = `<img src="${esc(el.getAttribute("src"))}" alt=""/>`;
            this.root.appendChild(box);
        } else if (act === "unzoom") {
            el.remove();
        } else if (act === "print") {
            window.print();
        }
    }
    setLang(lang) {
        this.lang = lang;
        window.localStorage.setItem(KEY, this.lang);
        this.render();
    }
    go(ch, sec, task) {
        this.at = { ch, sec, task }; this.query = "";
        this.open[ch] = true;
        if (sec) this.open[`${ch}/${sec}`] = true;
        this.render();
        const main = this.root.querySelector(".g-main");
        if (main) main.scrollTop = 0;
    }
    // ------------------------------------------------------------------ drawing
    render() {
        // Arabic reads right to left: the whole guide turns around (columns, lists, notes, arrows)
        this.root.setAttribute("dir", RTL.has(this.lang) ? "rtl" : "ltr");
        this.root.setAttribute("lang", this.lang.replace("_", "-"));
        this.root.innerHTML = `
            <aside class="g-side">
                <div class="g-brand" data-act="home">
                    <img class="g-brand-icon" src="/${MOD}/static/description/icon.png" alt=""/>
                    <div><div class="g-brand-title">${esc(this.t(UI.title))}</div>
                    <div class="g-brand-sub">${esc(this.t(UI.sub))}</div></div>
                </div>
                <div class="g-search">${ic("search")}<input type="text" placeholder="${esc(this.t(UI.search))}" value="${esc(this.query)}"/></div>
                <nav class="g-tree"></nav>
                <div class="g-side-foot">MINIGATE</div>
            </aside>
            <section class="g-main"></section>`;
        this.renderTree();
        this.renderMain();
    }
    renderTree() {
        const a = this.at;
        const html = GUIDE.map((ch, i) => {
            const open = this.open[ch.id] || a.ch === ch.id;
            const secs = open ? `<div class="g-tree-sub">${(ch.sections || []).map((sec, n) => {
                const hasTasks = sec.tasks && sec.tasks.length;
                const key = `${ch.id}/${sec.id}`;
                const sOpen = this.open[key] || (a.ch === ch.id && a.sec === sec.id);
                const active = a.ch === ch.id && a.sec === sec.id && !a.task ? "is-active" : "";
                const tasks = hasTasks && sOpen ? `<div class="g-tree-tasks">${sec.tasks.map((task, k) =>
                    this.link({ ch, sec, task }, `${ic("pointer")}<span class="g-tree-num">${i + 1}.${n + 1}.${k + 1}</span><span>${esc(this.t(task.title))}</span>`,
                        a.task === task.id && a.sec === sec.id ? "is-active" : "")).join("")}</div>` : "";
                return `<div class="g-tree-row g-tree-row2">
                        ${hasTasks ? `<span class="g-fold" data-act="fold" data-id="${key}">${sOpen ? "▾" : "▸"}</span>` : `<span class="g-fold"></span>`}
                        ${this.link({ ch, sec, task: null }, `${ic(sec.icon || "file-text")}<span class="g-tree-num">${i + 1}.${n + 1}</span><span>${esc(this.t(sec.title))}</span>`, active)}
                    </div>${tasks}`;
            }).join("")}</div>` : "";
            return `<div class="g-tree-ch ${a.ch === ch.id ? "is-open" : ""}">
                <div class="g-tree-row">
                    <span class="g-fold" data-act="fold" data-id="${ch.id}">${open ? "▾" : "▸"}</span>
                    ${this.link({ ch, sec: null, task: null }, `${ic(ch.icon || "book-open")}<span class="g-tree-num">${i + 1}</span><span>${esc(this.t(ch.title))}</span>`)}
                </div>${secs}</div>`;
        }).join("");
        this.root.querySelector(".g-tree").innerHTML = html;
    }
    top() {
        const { ch, sec, task } = this.find(this.at.ch, this.at.sec, this.at.task);
        let crumbs = `<a data-act="home">${esc(this.t(UI.title))}</a>`;
        if (ch) crumbs += ` <i>›</i> ` + this.link({ ch, sec: null, task: null }, `${this.code(ch)}. ${esc(this.t(ch.title))}`);
        if (sec) crumbs += ` <i>›</i> ` + this.link({ ch, sec, task: null }, `${this.code(ch, sec)}. ${esc(this.t(sec.title))}`);
        if (task) crumbs += ` <i>›</i> <span>${this.code(ch, sec, task)}. ${esc(this.t(task.title))}</span>`;
        // two languages: two buttons; more: a list
        const lang = AVAIL.length <= 2
            ? AVAIL.map(([l, name]) => `<button class="${this.lang === l ? "is-on" : ""}" data-act="lang" data-lang="${l}">${name}</button>`).join("")
            : `<select data-act="lang" aria-label="${esc(this.t(UI.langTip))}">${AVAIL.map(([l, name]) =>
                `<option value="${l}" ${this.lang === l ? "selected" : ""}>${name}</option>`).join("")}</select>`;
        return `<div class="g-top"><div class="g-crumb">${crumbs}</div>
            <div class="g-top-right"><div class="g-lang" title="${esc(this.t(UI.langTip))}">${lang}</div>
            <button class="g-btn" data-act="print" title="${esc(this.t(UI.print))}">${ic("printer")}</button></div></div>`;
    }
    chips(roles) {
        return (roles || ["all"]).map((r) => `<span class="g-chip g-chip-${r}">${esc(this.t(ROLES[r] || r))}</span>`).join("");
    }
    who(roles) {
        return `<div class="g-who"><span class="g-who-lbl">${esc(this.t(UI.who))}</span>${this.chips(roles)}</div>`;
    }
    renderMain() {
        const main = this.root.querySelector(".g-main");
        const { ch, sec, task } = this.find(this.at.ch, this.at.sec, this.at.task);
        let page;
        if (this.query.trim().length >= 2) page = this.searchResults();
        else if (task) page = this.textPage(ch, sec, task);
        else if (sec && sec.tasks && sec.tasks.length) page = this.listPage(ch, sec);
        else if (sec) page = this.textPage(ch, sec, null);
        else if (ch) page = this.listPage(ch, null);
        else page = this.cover();
        main.innerHTML = this.top() + `<div class="g-page">${page}</div>`;
    }
    cover() {
        const cards = GUIDE.map((ch, i) => this.link({ ch, sec: null, task: null }, `
                <div class="g-card-head"><span class="g-card-icon">${ic(ch.icon || "book-open")}</span><span class="g-card-num">${esc(this.t(UI.chapter))} ${i + 1}</span></div>
                <div class="g-card-title">${esc(this.t(ch.title))}</div>
                <div class="g-card-desc">${esc(this.t(ch.desc))}</div>
                <div class="g-card-foot"><span>${this.chips(ch.roles)}</span><span class="g-card-count">${(ch.sections || []).length} ${esc(this.t(UI.sections))}</span></div>`, "g-card")).join("");
        return `<div class="g-hero"><div class="g-hero-kind">MINIGATE</div><h1>${esc(this.t(UI.heroTitle))}</h1><p>${fmt(this.t(UI.heroText))}</p></div>
            <div class="g-cards">${cards}</div>
            <div class="g-foot">${esc(this.t(UI.foot))}</div>`;
    }
    lead(x) {
        const first = (x.blocks || []).find((b) => b.p || b.step || b.steps) || {};
        const text = first.p ? this.t(first.p) : first.step ? this.t(first.step.t) : first.steps ? this.t(first.steps[0].t) : this.t(x.desc) || "";
        return String(text).replace(/\*\*|`|\[\[|\]\]|\(\(|\)\)/g, "").slice(0, 150);
    }
    // a chapter (list of topics) or a topic that has tasks (list of tasks)
    listPage(ch, sec) {
        const items = sec ? sec.tasks.map((task) => ({ ch, sec, task, obj: task })) : (ch.sections || []).map((s) => ({ ch, sec: s, task: null, obj: s }));
        const rows = items.map((p) => this.link(p, `
                <span class="g-sub-code">${this.code(p.ch, p.sec, p.task)}</span>
                <span class="g-sub-text"><span class="g-sub-name">${esc(this.t(p.obj.title))}</span><span class="g-sub-sum">${esc(this.lead(p.obj))}</span></span>
                <span class="g-sub-go">›</span>`, "g-sub")).join("");
        const obj = sec || ch;
        const kind = sec ? UI.topic : UI.chapter;
        const intro = (obj.blocks || []).map((b) => this.block(b, {})).join("");
        return `<div class="g-head"><div class="g-kind">${esc(this.t(kind))} ${this.code(ch, sec)}</div>
                <h1>${ic(obj.icon || (sec ? "file-text" : ch.icon || "book-open"))} ${esc(this.t(obj.title))}</h1>
                ${this.who(obj.roles || ch.roles)}${obj.desc ? `<p class="g-lead">${fmt(this.t(obj.desc))}</p>` : ""}</div>
            ${intro ? `<article class="g-section">${intro}</article>` : ""}
            <div class="g-sublist-title">${esc(this.t(sec ? UI.inTopic : UI.inChapter))}</div>
            <div class="g-sublist">${rows}</div>`;
    }
    textPage(ch, sec, task) {
        const obj = task || sec;
        const all = this.pages();
        const at = all.findIndex((x) => x.sec === sec && x.task === task);
        const prev = all[at - 1], next = all[at + 1];
        const nav = (x, cls, label) => x ? this.link(x, `<small>${esc(label)}</small><span>${this.code(x.ch, x.sec, x.task)} ${esc(this.t((x.task || x.sec).title))}</span>`, cls) : "<span></span>";
        const counter = { n: 0 };
        return `<div class="g-head"><div class="g-kind">${esc(this.t(task ? UI.task : UI.topic))} ${this.code(ch, sec, task)}</div>
                <h1>${ic(obj.icon || (task ? "pointer" : "file-text"))} ${esc(this.t(obj.title))}</h1>
                ${this.who(obj.roles || sec.roles || ch.roles)}</div>
            <article class="g-article">${(obj.blocks || []).map((b) => this.block(b, counter)).join("")}</article>
            <div class="g-nav">${nav(prev, "", this.t(UI.prev))}${nav(next, "g-next", this.t(UI.next))}</div>`;
    }
    image(name, legend) {
        const src = `${IMG}${this.lang}/${name}.webp`;
        const fallback = `${IMG}en/${name}.webp`;
        const leg = legend && legend.length ? `<ol class="g-legend">${legend.map((x, i) =>
            `<li><span class="g-dot">${i + 1}</span><span>${fmt(this.t(x))}</span></li>`).join("")}</ol>` : "";
        return `<figure class="g-fig ${leg ? "has-legend" : ""}"><img data-act="zoom" loading="lazy" src="${src}" data-fallback="${fallback}" alt=""/>${leg}</figure>`;
    }
    block(b, counter) {
        if (b.step) {
            counter.n = (counter.n || 0) + 1;
            const s = b.step;
            return `<section class="g-step">
                <div class="g-step-head"><span class="g-step-badge">${esc(this.t(UI.step))} ${counter.n}</span><h2>${esc(this.t(s.title))}</h2></div>
                ${s.t ? `<p>${fmt(this.t(s.t))}</p>` : ""}
                ${s.img ? this.image(s.img, s.legend) : ""}
                ${s.tip ? `<div class="g-note g-tip">${ic("lightbulb")}<div>${fmt(this.t(s.tip))}</div></div>` : ""}
            </section>`;
        }
        if (b.p) return `<p>${fmt(this.t(b.p))}</p>`;
        if (b.h) return `<h3>${esc(this.t(b.h))}</h3>`;
        if (b.tip) return `<div class="g-note g-tip">${ic("lightbulb")}<div>${fmt(this.t(b.tip))}</div></div>`;
        if (b.warn) return `<div class="g-note g-warn">${ic("triangle-alert")}<div>${fmt(this.t(b.warn))}</div></div>`;
        if (b.ok) return `<div class="g-note g-ok">${ic("circle-check")}<div>${fmt(this.t(b.ok))}</div></div>`;
        if (b.img) return this.image(b.img, b.legend);
        if (b.list) return `<ul class="g-list">${this.t(b.list).map((x) => `<li>${fmt(x)}</li>`).join("")}</ul>`;
        if (b.steps) {
            return `<ol class="g-steps">${b.steps.map((s, i) => `<li><span class="g-step-num">${i + 1}</span><div>
                <div>${fmt(this.t(s.t))}</div>${s.img ? this.image(s.img, s.legend) : ""}</div></li>`).join("")}</ol>`;
        }
        if (b.table) {
            const head = this.t(b.table.head), rows = this.t(b.table.rows);
            return `<div class="g-table-wrap"><table class="g-table"><thead><tr>${head.map((h) => `<th>${fmt(h)}</th>`).join("")}</tr></thead>
                <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        }
        if (b.faq) return this.t(b.faq).map(([q, a]) => `<details class="g-faq"><summary>${fmt(q)}</summary><div>${fmt(a)}</div></details>`).join("");
        return "";
    }
    blockText(b) {
        const out = [];
        const add = (v) => { if (v != null) out.push(Array.isArray(v) ? v.flat(3).join(" ") : String(v)); };
        for (const k of ["p", "h", "tip", "warn", "ok", "list", "faq"]) if (b[k]) add(this.t(b[k]));
        if (b.step) { add(this.t(b.step.title)); add(this.t(b.step.t)); (b.step.legend || []).forEach((x) => add(this.t(x))); }
        if (b.steps) b.steps.forEach((s) => add(this.t(s.t)));
        if (b.legend) b.legend.forEach((x) => add(this.t(x)));
        if (b.table) { add(this.t(b.table.head)); add(this.t(b.table.rows)); }
        return out.join(" ");
    }
    searchResults() {
        const words = norm(this.query).split(/\s+/).filter(Boolean);
        const hits = this.pages().map((p) => {
            const obj = p.task || p.sec;
            const text = [this.t(p.ch.title), this.t(p.sec.title), p.task ? this.t(p.task.title) : "", ...(obj.blocks || []).map((b) => this.blockText(b))]
                .join(" ").replace(/\*\*|`|\[\[|\]\]|\(\(|\)\)/g, "");
            const hay = norm(text);
            if (!words.every((w) => hay.includes(w))) return "";
            const from = Math.max(0, hay.indexOf(words[0]) - 60);
            return this.link(p, `<div class="g-hit-title">${this.code(p.ch, p.sec, p.task)} ${esc(this.t(obj.title))}</div>
                <div class="g-hit-where">${esc(this.t(p.ch.title))}${p.task ? " › " + esc(this.t(p.sec.title)) : ""}</div>
                <div class="g-hit-text">…${esc(text.slice(from, from + 220))}…</div>`, "g-hit");
        }).filter(Boolean);
        return `<div class="g-hero g-hero-small"><h1>${ic("search")} ${esc(this.query)}</h1><p>${hits.length} ${esc(this.t(UI.results))}</p></div>
            ${hits.join("") || `<p class="g-empty">${esc(this.t(UI.noResult))}</p>`}`;
    }
}

export class ModuleGuide extends Component {
    static template = xml`<div class="o_mg_guide o_mg_guide_minigate_menu_badge_web_responsive"/>`;
    setup() {
        // no useRef: it does not exist in every Owl version that Odoo 17–20 ship
        onMounted(() => {
            const el = document.querySelector(".o_mg_guide:not([data-on])");
            if (el) { el.dataset.on = "1"; this.app = new GuideApp(el); }
        });
        onWillUnmount(() => this.app && this.app.destroy());
    }
}

registry.category("actions").add(`${MOD}.guide`, ModuleGuide);
