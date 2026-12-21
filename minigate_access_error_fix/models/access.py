"""Which of these records may the current user read / write? (Odoo 17–20, without raising an error.)"""


def allowed(records, operation="read"):
    """Return the part of ``records`` the user of ``records.env`` may access with ``operation``."""
    if not records or records.env.su:
        return records
    if hasattr(records, "_filtered_access"):  # Odoo 18+
        return records._filtered_access(operation)
    if not records.check_access_rights(operation, raise_exception=False):  # Odoo 17
        return records.browse()
    return records._filter_access_rules(operation)


def readable(records):
    return allowed(records, "read")
