/** @odoo-module **/
// Menu Badges service: loads the numbers (minigate.menu.badge get_badges) when Odoo opens, every few minutes,
// when the home menu opens and when the browser tab comes back. Draws the numbers on:
//  - every app in the app menus (standard apps dropdown, phone side menu, web_responsive home screen): `.o_app[data-menu-xmlid]`
//  - the sub menus of the open app (top bar, dropdowns, phone menu)
// Click a number on an app → popup of its lines. Click a number on a sub menu → the filtered list (one line) or the popup.
import { reactive } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { MenuBadgeDialog } from "./badge_dialog";

const MIN_GAP_MS = 15000;

export const menuBadgeService = {
    dependencies: ["orm", "action", "menu", "dialog"],
    start(env, { orm, action, menu, dialog }) {
        const state = reactive({ apps: {} });
        let last = 0;
        let loading = false;
        let timer = null;
        let refreshMs = 120000;

        async function reload(force = false) {
            if (loading || (!force && Date.now() - last < MIN_GAP_MS)) {
                return;
            }
            loading = true;
            try {
                const res = await orm.silent.call("minigate.menu.badge", "get_badges", []);
                state.apps = res.apps || {};
                const ms = (res.refresh || 2) * 60000;
                if (ms !== refreshMs || !timer) {
                    refreshMs = ms;
                    clearInterval(timer);
                    timer = setInterval(() => document.visibilityState === "visible" && reload(true), refreshMs);
                }
                last = Date.now();
            } catch {
                // offline, or the module is not installed on the server yet: keep the old numbers, try again later
            } finally {
                loading = false;
                schedule();
            }
        }

        function ofApp(app) {
            return (app && state.apps[app.xmlid]) || null;
        }

        function appByXmlid(xmlid) {
            return menu.getApps().find((a) => a.xmlid === xmlid);
        }

        function showLines(title, lines) {
            dialog.add(MenuBadgeDialog, { title, lines });
        }

        function showApp(app) {
            const d = ofApp(app);
            if (d && d.lines.length) {
                showLines(_t("What's new in %s", app.name), d.lines);
            }
        }

        /** Open exactly the records of one line (filtered list), or its action / menu. */
        async function open(line) {
            const app = menu.getAll().find((m) => m.id === line.menu_path?.[0]) || null;
            const pick = () => line.menu_id && menu.getMenu(line.menu_id) && menu.setCurrentMenu(line.menu_id);
            if (line.model) {
                await action.doAction(
                    {
                        type: "ir.actions.act_window",
                        name: line.label,
                        res_model: line.model,
                        domain: line.domain || [],
                        views: [[false, "list"], [false, "form"]],
                        target: "current",
                        context: { create: false },
                    },
                    { clearBreadcrumbs: true }
                );
                pick();
            } else if (line.action) {
                await action.doAction(line.action, { clearBreadcrumbs: true });
                pick();
            } else if (line.menu_id && menu.getMenu(line.menu_id)) {
                await menu.selectMenu(line.menu_id);
            }
            return app;
        }

        async function openGuide() {
            await action.doAction("minigate_menu_badge.action_guide");
        }

        // ------------------------------------------------------------------ drawing the numbers
        let queued = false;
        function schedule() {
            if (!queued) {
                queued = true;
                requestAnimationFrame(() => {
                    queued = false;
                    draw();
                });
            }
        }

        const stop = (ev) => ev.stopPropagation(); // pressing the number must not open the app / the dropdown

        function onAppBadge(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            const app = appByXmlid(ev.currentTarget.dataset.mgbApp);
            if (app) {
                showApp(app);
            }
        }

        function onMenuBadge(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            const id = Number(ev.currentTarget.dataset.mgbMenu);
            const d = ofApp(menu.getCurrentApp());
            const lines = ((d && d.lines) || []).filter((l) => (l.menu_path || []).includes(id));
            if (lines.length === 1) {
                open(lines[0]);
            } else if (lines.length > 1) {
                const m = menu.getMenu(id);
                showLines(_t("What's new in %s", (m && m.name) || ""), lines);
            }
        }

        function put(el, cls, count, urgent, key, value, handler, title) {
            let b = el.querySelector(`:scope > .${cls}`);
            if (!count) {
                b?.remove();
                return;
            }
            const text = count > 99 ? "99+" : String(count);
            if (!b) {
                b = document.createElement("span");
                b.className = `o_mgb_badge ${cls}`;
                b.setAttribute("role", "button");
                b.addEventListener("click", handler);
                b.addEventListener("pointerdown", stop);
                b.addEventListener("mousedown", stop);
                el.appendChild(b);
            }
            b.dataset[key] = String(value);
            b.classList.toggle("o_mgb_urgent", !!urgent);
            b.title = title;
            if (b.textContent !== text) {
                b.textContent = text;
            }
        }

        function draw() {
            // apps (home menu / apps dropdown / phone side menu / web_responsive)
            for (const el of document.querySelectorAll(".o_app[data-menu-xmlid]")) {
                const d = state.apps[el.dataset.menuXmlid];
                put(el, "o_mgb_app", d ? d.count : 0, d && d.urgent, "mgbApp", el.dataset.menuXmlid, onAppBadge,
                    d ? d.details.join("\n") + "\n" + _t("Click the number to see what and where") : "");
            }
            // sub menus of the open app
            const d = ofApp(menu.getCurrentApp());
            const byId = (d && d.menus) || {};
            const hint = _t("Click the number to open the new items");
            for (const el of document.querySelectorAll(".o_main_navbar [data-section], .o-dropdown--menu [data-section]")) {
                if (el.classList.contains("o_app") || el.closest(".o_navbar_apps_menu") || el.classList.contains("o_menu_brand")) {
                    continue;
                }
                const id = Number(el.dataset.section);
                put(el, "o_mgb_sub", byId[id] || 0, true, "mgbMenu", id, onMenuBadge, hint);
            }
            for (const el of document.querySelectorAll(".o_burger_menu_content [data-menu-xmlid]:not(.o_app)")) {
                const m = menu.getAll().find((x) => x.xmlid === el.dataset.menuXmlid);
                put(el, "o_mgb_sub", (m && byId[m.id]) || 0, true, "mgbMenu", m ? m.id : 0, onMenuBadge, hint);
            }
        }

        new MutationObserver((records) => {
            if (records.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && !n.classList.contains("o_mgb_badge")))) {
                schedule();
            }
        }).observe(document.body, { childList: true, subtree: true });

        setTimeout(() => reload(true), 1500);
        document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && reload());
        env.bus.addEventListener("APPS_MENU:STATE_CHANGED", ({ detail }) => detail && reload()); // web_responsive home screen
        env.bus.addEventListener("MENUS:APP-CHANGED", schedule);
        return { state, reload, ofApp, open, showApp, openGuide };
    },
};

registry.category("services").add("minigate_menu_badge", menuBadgeService);
