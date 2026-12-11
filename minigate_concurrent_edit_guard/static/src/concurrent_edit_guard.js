/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { ORM } from "@web/core/orm_service";

// "model,id" -> the record's write_date at the moment this browser tab read it.
const STAMPS = new Map();
const MAX_STAMPS = 2000;

function remember(model, records) {
    for (const rec of records || []) {
        if (rec && rec.__mg_wd) {
            if (STAMPS.size >= MAX_STAMPS) {
                STAMPS.delete(STAMPS.keys().next().value); // forget the oldest
            }
            STAMPS.set(`${model},${rec.id}`, rec.__mg_wd);
            delete rec.__mg_wd; // the rest of the web client never sees it
        }
    }
}

function withFlag(kwargs, extra = {}) {
    return { ...kwargs, context: { ...(kwargs.context || {}), mg_edit_stamp: true, ...extra } };
}

patch(ORM.prototype, {
    async webRead(model, ids, kwargs = {}) {
        const records = await super.webRead(model, ids, withFlag(kwargs));
        remember(model, records);
        return records;
    },

    async webSave(model, ids, data, kwargs = {}) {
        const stamp = ids.length === 1 ? STAMPS.get(`${model},${ids[0]}`) : undefined;
        const records = await super.webSave(model, ids, data, withFlag(kwargs, stamp ? { mg_edit_wd: stamp } : {}));
        remember(model, records);
        return records;
    },

    async webSearchRead(model, domain, kwargs = {}) {
        const result = await super.webSearchRead(model, domain, kwargs);
        // a list shows fresh data: forget older stamps so a quick edit in the list is not blocked by an old form visit
        for (const rec of (result && result.records) || []) {
            STAMPS.delete(`${model},${rec.id}`);
        }
        return result;
    },
});
