import { patch } from "@web/core/utils/patch";
import { session } from "@web/session";
import { localization } from "@web/core/l10n/localization";
import { Message } from "@mail/core/common/message_model";
import { DateTimeField } from "@web/views/fields/datetime/datetime_field";
import { registry } from "@web/core/registry";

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
    get dateSimpleWithDay() {
        const original = super.dateSimpleWithDay;
        if (!enabled()) {
            return original;
        }
        const now = DateTime.now();
        if (this.datetime.hasSame(now, "day") || this.datetime.hasSame(now.minus({ day: 1 }), "day")) {
            return original; // "Today at …" / "Yesterday at …" are clear without a year
        }
        return numeric(this.datetime);
    },
    // odoo20-only-start
    get datetimeMedium() {
        return enabled() ? numeric(this.datetime, true) : super.datetimeMedium;
    },
    // odoo20-only-end
});


// Date and date-time fields: Odoo 19 and 20 show «Dec 9» unless the field asks for the numeric form.
patch(DateTimeField.prototype, {
    getFormattedValue(valueIndex, numericOption) {
        return super.getFormattedValue(valueIndex, enabled() ? true : numericOption);
    },
});

// Any other place that formats a date through the registry (for example grouped lists).
const formatters = registry.category("formatters");
for (const type of ["date", "datetime"]) {
    const original = formatters.get(type, null);
    if (original) {
        formatters.add(
            type,
            (value, options = {}) => original(value, enabled() ? { ...options, numeric: true } : options),
            { force: true }
        );
    }
}
