from odoo import _, fields, models, tools
from odoo.exceptions import UserError

MB = 1048576.0
KINDS = [
    ("image", "Images"), ("pdf", "PDF"), ("office", "Office documents"), ("video", "Video"), ("audio", "Audio"),
    ("archive", "Archives"), ("text", "Text and data"), ("other", "Other"),
]


class MgAttachmentStorage(models.Model):
    """One line per stored file (ir.attachment of type «File»), read straight from the database, nothing stored.
    «Disk size» counts a file once when several attachments share the same stored file (same content)."""
    _name = "mg.attachment.storage"
    _description = "Attachment storage"
    _auto = False
    _order = "size_mb desc"
    _rec_name = "name"

    attachment_id = fields.Many2one("ir.attachment", string="Attachment", readonly=True)
    name = fields.Char(readonly=True)
    res_model = fields.Char(string="Document model", readonly=True)
    res_id = fields.Integer(string="Document ID", readonly=True)
    model_id = fields.Many2one("ir.model", string="Document type", readonly=True)
    company_id = fields.Many2one("res.company", string="Company", readonly=True)
    kind = fields.Selection(KINDS, string="File type", readonly=True)
    mimetype = fields.Char(string="Mime type", readonly=True)
    month = fields.Date(string="Month", readonly=True)
    created = fields.Datetime(string="Created on", readonly=True)
    size_mb = fields.Float(string="Size (MB)", digits=(16, 2), readonly=True)
    disk_mb = fields.Float(string="Disk size (MB)", digits=(16, 2), readonly=True,
                           help="A file shared by several attachments is counted once.")
    shared = fields.Boolean(string="Shared file", readonly=True,
                            help="The same stored file is used by several attachments.")
    storage = fields.Selection([("file", "File store"), ("db", "Database")], string="Stored in", readonly=True)
    is_field = fields.Boolean(string="Image or file field", readonly=True,
                              help="The file belongs to a field of the document (a picture, a signature…), not to the chatter.")

    def init(self):
        tools.drop_view_if_exists(self.env.cr, self._table)
        self.env.cr.execute(f"CREATE OR REPLACE VIEW {self._table} AS ({self._mg_query()})")  # only the table name and a fixed query, no value from users

    def _mg_query(self):
        group = "COALESCE(a.store_fname, a.checksum, a.id::text)"
        return f"""
            SELECT a.id AS id, a.id AS attachment_id, a.name AS name, a.res_model AS res_model, a.res_id AS res_id,
                   m.id AS model_id, a.company_id AS company_id, a.mimetype AS mimetype,
                   CASE
                       WHEN split_part(a.mimetype, '/', 1) = 'image' THEN 'image'
                       WHEN a.mimetype = 'application/pdf' THEN 'pdf'
                       WHEN split_part(a.mimetype, '/', 1) = 'video' THEN 'video'
                       WHEN split_part(a.mimetype, '/', 1) = 'audio' THEN 'audio'
                       WHEN starts_with(a.mimetype, 'application/vnd.openxmlformats') OR starts_with(a.mimetype, 'application/vnd.ms-')
                            OR a.mimetype = 'application/msword' OR starts_with(a.mimetype, 'application/vnd.oasis.opendocument') THEN 'office'
                       WHEN a.mimetype IN ('application/zip', 'application/x-zip-compressed', 'application/gzip', 'application/x-gzip',
                            'application/x-tar', 'application/x-7z-compressed', 'application/x-rar-compressed', 'application/vnd.rar') THEN 'archive'
                       WHEN split_part(a.mimetype, '/', 1) = 'text' OR a.mimetype IN ('application/json', 'application/xml', 'application/javascript') THEN 'text'
                       ELSE 'other'
                   END AS kind,
                   date_trunc('month', a.create_date)::date AS month,
                   a.create_date AS created,
                   COALESCE(a.file_size, 0) / {MB} AS size_mb,
                   CASE WHEN row_number() OVER (PARTITION BY {group} ORDER BY a.id) = 1
                        THEN COALESCE(a.file_size, 0) / {MB} ELSE 0 END AS disk_mb,
                   count(*) OVER (PARTITION BY {group}) > 1 AS shared,
                   CASE WHEN a.store_fname IS NULL THEN 'db' ELSE 'file' END AS storage,
                   a.res_field IS NOT NULL AS is_field
              FROM ir_attachment a
              LEFT JOIN ir_model m ON m.model = a.res_model
             WHERE a.type = 'binary'
        """

    def action_open_document(self):
        """Open the document the file is attached to (only what the administrator could open anyway)."""
        self.ensure_one()
        if not self.res_model or not self.res_id or self.res_model not in self.env:
            raise UserError(_("This file is not attached to a document."))
        record = self.env[self.res_model].browse(self.res_id).exists()
        if not record:
            raise UserError(_("The document of this file no longer exists."))
        return {
            "type": "ir.actions.act_window",
            "res_model": self.res_model,
            "res_id": record.id,
            "views": [(False, "form")],
            "target": "current",
        }
