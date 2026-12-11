/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { session } from "@web/session";
import { localization } from "@web/core/l10n/localization";
import { Message } from "@mail/core/common/message_model";

const { DateTime } = luxon;

/** The administrator can switch the app off in Settings (flag sent with the session). */
function enabled() {
    return session.mg_date_year !== false;
}

/** Format of the user's language, with a four-digit year and without seconds, e.g. 09/12/2026 14:30 */
function numeric(dt, withSeconds = false) {
    let format = localization.dateTimeFormat || `${localization.dateFormat} ${localization.timeFormat}`;
    format = format.replace(/(?<!y)yy(?!y)/, "yyyy");
    if (!withSeconds) {
        format = format.replace(/[:.]ss/, "");
    }
    return dt.toFormat(format);
}

patch(Message.prototype, {
    get datetimeShort() {
        return enabled() ? numeric(this.datetime, true) : super.datetimeShort;
    },
});

