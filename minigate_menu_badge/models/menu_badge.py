"""Menu Badges: count what is waiting for the current user in each app and tell the web client where it is.

Every app (root menu) adds up its «sources». A source is a method named ``_badge_src_<key>`` that returns lines
``(app root menu xmlid, count, label, urgent, open)`` where ``open`` says what to show when the user clicks:
``{'model': ..., 'domain': [...]}`` (a filtered list of exactly the counted records), ``{'action': xmlid}`` or
``{'menu_xmlid': xmlid}``. Other modules add sources by inheriting ``minigate.menu.badge`` (see the README).

Rules that keep the number honest:
- only the current user's own work, counted with the user's own access rights (no sudo on business data);
- the number on a line is the number of records the click opens (activities: the line also says on how many records);
- tasks in a folded stage (Done / Cancelled columns) are not counted;
- a source whose app is not installed, or that the user cannot read, gives nothing; a broken source is skipped.
"""
import logging
from datetime import datetime, time, timedelta

import pytz

from odoo import api, fields, models

_logger = logging.getLogger(__name__)

PARAM_OFF = 'minigate_menu_badge.disabled_sources'
PARAM_REFRESH = 'minigate_menu_badge.refresh_minutes'

# A model shown in several apps → the app where its activities are counted
MAIN_APP = {
    'crm.lead': 'crm.crm_menu_root',
    'res.partner': 'contacts.menu_contacts',
    'account.move': 'account.menu_finance',
    'account.payment': 'account.menu_finance',
    'project.project': 'project.menu_main_pm',
    'project.task': 'project.menu_main_pm',
    'sale.order': 'sale.sale_menu_root',
    'purchase.order': 'purchase.menu_purchase_root',
    'hr.employee': 'hr.menu_hr_root',
    'calendar.event': 'calendar.mail_menu_calendar',
}


class MinigateMenuBadge(models.AbstractModel):
    _name = 'minigate.menu.badge'
    _description = 'Menu Badges'

    # ------------------------------------------------------------------ API for the web client
    @api.model
    def get_badges(self):
        """{'refresh': minutes, 'apps': {root xmlid: {'count', 'urgent', 'details': [str], 'lines': [...],
        'menus': {menu id: count}}}} — only apps with something to show."""
        apps = {}
        off = self.disabled_sources()
        for name in sorted(n for n in dir(type(self)) if n.startswith('_badge_src_')):
            if name[len('_badge_src_'):] in off:
                continue
            try:
                with self.env.cr.savepoint():
                    for xmlid, count, label, urgent, *opn in getattr(self, name)() or []:
                        if count:
                            a = apps.setdefault(xmlid, {'count': 0, 'urgent': False, 'details': [], 'lines': [], 'menus': {}})
                            a['count'] += count
                            a['urgent'] = a['urgent'] or bool(urgent)
                            a['details'].append(f'{count} {label}')
                            a['lines'].append(dict(opn[0] if opn else {}, label=label, count=count, urgent=bool(urgent)))
            except Exception as e:  # one broken source (missing right, renamed field…) must not hide the others
                _logger.info("Menu Badges: source %s skipped (%s)", name, e)
        visible = self._visible_roots()
        apps = {k: v for k, v in apps.items() if k in visible}
        if apps:
            try:
                self._place_in_menus(apps)
            except Exception as e:  # only the «where» part is lost, the numbers stay
                _logger.info("Menu Badges: could not place lines in sub menus (%s)", e)
        return {'refresh': self.refresh_minutes(), 'apps': apps}

    @api.model
    def _param(self, key, value=None):
        """Read (value None) or write a setting. Odoo 20 has get_str/set_str, Odoo 17-19 get_param/set_param.
        sudo: plain settings of this app, no business data."""
        icp = self.env['ir.config_parameter'].sudo()
        if value is None:
            return (icp.get_str(key) if hasattr(icp, 'get_str') else icp.get_param(key)) or ''
        return icp.set_str(key, value) if hasattr(icp, 'set_str') else icp.set_param(key, value)

    @api.model
    def disabled_sources(self):
        return {x.strip() for x in self._param(PARAM_OFF).split(',') if x.strip()}

    @api.model
    def refresh_minutes(self):
        try:
            return max(1, int(self._param(PARAM_REFRESH) or 2))
        except ValueError:
            return 2

    # ------------------------------------------------------------------ where lines live in the menus
    @api.model
    def _place_in_menus(self, apps):
        """Each line → the first visible sub menu of its app that opens its model; count it on that menu and its parents."""
        Menu = self.env['ir.ui.menu'].sudo()  # sudo: read the menu tree (names, actions) of menus the user can already see
        visible = Menu.browse(self.env['ir.ui.menu']._visible_menu_ids())
        seq = {m.id: m.sequence for m in visible}
        names = {m.id: m.name for m in visible}

        def order(m):  # order shown in the menu bar: sequence at every level
            return [(seq.get(int(i), 0), int(i)) for i in m.parent_path.strip('/').split('/')]

        by_model = {}
        for m in sorted(visible.filtered(lambda m: m.action and m.action._name == 'ir.actions.act_window'), key=order):
            by_model.setdefault((int(m.parent_path.split('/')[0]), m.action.res_model), m.id)
        root_id = {v: k for k, v in Menu.browse({int(m.parent_path.split('/')[0]) for m in visible}).get_external_id().items()}
        for xmlid, a in apps.items():
            root = root_id.get(xmlid)
            for line in a['lines']:
                ref = line.pop('menu_xmlid', None)
                rec = self.env.ref(ref, raise_if_not_found=False) if ref else None
                mid = (rec.id if rec else None) or by_model.get((root, line.get('model')))
                if not mid or mid not in seq or mid == root:
                    line['menu_id'] = root
                    line['menu_path'] = []
                    continue
                path = [int(i) for i in Menu.browse(mid).parent_path.strip('/').split('/')[1:]]
                line.update(menu_id=mid, menu_path=path, where=' › '.join(names.get(i) or Menu.browse(i).name for i in path))
                for i in path:
                    a['menus'][i] = a['menus'].get(i, 0) + line['count']

    @api.model
    def _visible_roots(self):
        Menu = self.env['ir.ui.menu']
        roots = Menu.browse(Menu._visible_menu_ids()).filtered(lambda m: not m.parent_id)
        return {x for x in roots.get_external_id().values() if x}

    @api.model
    def _app_of_model(self):
        """model → root menu xmlid, found from the window actions of the menus the user can see."""
        Menu = self.env['ir.ui.menu'].sudo()  # sudo: read actions of menus the user can already see
        menus = Menu.browse(self.env['ir.ui.menu']._visible_menu_ids()).filtered(
            lambda m: m.action and m.action._name == 'ir.actions.act_window')
        root_ids = {int(m.parent_path.split('/')[0]) for m in menus}
        root_xmlid = Menu.browse(root_ids).get_external_id()
        order = {m.id: (m.sequence, m.id) for m in Menu.browse(root_ids)}
        out = {}
        for m in sorted(menus, key=lambda m: order[int(m.parent_path.split('/')[0])]):
            root = root_xmlid.get(int(m.parent_path.split('/')[0]))
            if root:
                out.setdefault(m.action.res_model, root)
        shown = set(root_xmlid.values())
        out.update({k: v for k, v in MAIN_APP.items() if v in shown})
        return out

    # ------------------------------------------------------------------ helpers
    def _can_read(self, model):
        return model in self.env and self.env[model].has_access('read')

    def _today(self):
        """(start of today, start of tomorrow) in UTC for Datetime fields, and today's date — in the user's time zone."""
        tz = pytz.timezone(self.env.user.tz or 'UTC')
        day = datetime.now(tz).date()
        start = tz.localize(datetime.combine(day, time.min)).astimezone(pytz.utc).replace(tzinfo=None)
        return start, start + timedelta(days=1), day

    def _open_activities(self, model, day, overdue):
        mine = [('user_id', '=', self.env.uid), ('date_deadline', '<' if overdue else '=', fields.Date.to_string(day))]
        if 'activity_ids' in self.env[model]._fields:
            return {'model': model, 'domain': [('activity_ids', 'any', mine)]}
        return {'model': 'mail.activity', 'domain': [('res_model', '=', model)] + mine}

    # ------------------------------------------------------------------ sources (first line of the docstring = name in Settings)
    def _badge_src_activities(self):
        """Activities overdue or due today (every app)"""
        _s, _e, day = self._today()
        apps = self._app_of_model()
        out = []
        for overdue, op in ((True, '<'), (False, '=')):
            groups = self.env['mail.activity']._read_group(
                [('user_id', '=', self.env.uid), ('date_deadline', op, day)], ['res_model'], ['__count'])
            for model, count in groups:
                if model not in apps:
                    continue
                name = self.env['ir.model']._get(model).name or model
                opn = self._open_activities(model, day, overdue)
                recs = self.env[opn['model']].search_count(opn['domain'])
                if opn['model'] == model:
                    label = (self.env._("overdue activities on %(records)s record(s) (%(model)s)") if overdue else
                             self.env._("activities due today on %(records)s record(s) (%(model)s)")) % {'records': recs, 'model': name}
                else:
                    label = (self.env._("overdue activities (%(model)s)") if overdue else
                             self.env._("activities due today (%(model)s)")) % {'model': name}
                out.append((apps[model], count, label, overdue, opn))
        return out

    def _badge_src_discuss(self):
        """Unread messages in Discuss"""
        partner = self.env.user.partner_id
        unread = self.env['mail.notification'].search_count([
            ('res_partner_id', '=', partner.id), ('is_read', '=', False), ('notification_type', '=', 'inbox')])
        members = self.env['discuss.channel.member'].search([('partner_id', '=', partner.id)])
        channel = sum(members.mapped('message_unread_counter'))
        opn = {'action': 'mail.action_discuss'}
        return [('mail.menu_root_discuss', unread, self.env._("unread notifications"), False, opn),
                ('mail.menu_root_discuss', channel, self.env._("unread messages in channels and chats"), False, opn)]

    def _badge_src_calendar(self):
        """Meetings today"""
        if not self._can_read('calendar.event'):
            return []
        start, end, _day = self._today()
        domain = [('partner_ids', 'in', self.env.user.partner_id.id), ('start', '<', fields.Datetime.to_string(end)),
                  ('stop', '>=', fields.Datetime.to_string(max(start, fields.Datetime.now())))]
        return [('calendar.mail_menu_calendar', self.env['calendar.event'].search_count(domain),
                 self.env._("meetings left today"), False, {'model': 'calendar.event', 'domain': domain})]

    def _open_task_domain(self):
        return [('user_ids', 'in', self.env.uid), ('state', 'not in', ['1_done', '1_canceled'])]

    def _badge_src_todo(self):
        """To-dos not done"""
        if not self._can_read('project.task') or not self.env.ref('project_todo.menu_todo_todos', raise_if_not_found=False):
            return []
        domain = self._open_task_domain() + [
            ('project_id', '=', False),
            ('personal_stage_type_ids', 'not any', [('user_id', '=', self.env.uid), ('fold', '=', True)])]
        return [('project_todo.menu_todo_todos', self.env['project.task'].search_count(domain),
                 self.env._("to-dos not done"), False, {'model': 'project.task', 'domain': domain})]

    def _badge_src_tasks(self):
        """Project tasks due today or overdue"""
        if not self._can_read('project.task'):
            return []
        _s, end, _day = self._today()
        domain = self._open_task_domain() + [
            ('project_id', '!=', False), '|', ('stage_id', '=', False), ('stage_id.fold', '=', False),
            ('date_deadline', '<', fields.Datetime.to_string(end))]
        Task = self.env['project.task']
        late = Task.search_count(domain + [('date_deadline', '<', fields.Datetime.now())])
        return [('project.menu_main_pm', Task.search_count(domain), self.env._("tasks due today or overdue"), bool(late),
                 {'model': 'project.task', 'domain': domain})]

    def _badge_src_crm(self):
        """Leads and opportunities nobody owns"""
        if not self._can_read('crm.lead'):
            return []
        domain = [('user_id', '=', False), ('active', '=', True), '|', ('probability', '=', False), ('probability', '<', 100)]  # leads: no probability
        return [('crm.crm_menu_root', self.env['crm.lead'].search_count(domain),
                 self.env._("leads/opportunities nobody owns"), True, {'model': 'crm.lead', 'domain': domain})]

    def _badge_src_invoices(self):
        """Overdue customer invoices and vendor bills"""
        if not self._can_read('account.move'):
            return []
        _s, _e, day = self._today()
        base = [('state', '=', 'posted'), ('payment_state', 'in', ['not_paid', 'partial']),
                ('invoice_date_due', '<', fields.Date.to_string(day))]
        out_d, in_d = base + [('move_type', '=', 'out_invoice')], base + [('move_type', '=', 'in_invoice')]
        Move = self.env['account.move']
        return [('account.menu_finance', Move.search_count(out_d), self.env._("overdue customer invoices"), True,
                 {'model': 'account.move', 'domain': out_d, 'menu_xmlid': 'account.menu_action_move_out_invoice_type'}),
                ('account.menu_finance', Move.search_count(in_d), self.env._("overdue vendor bills"), True,
                 {'model': 'account.move', 'domain': in_d, 'menu_xmlid': 'account.menu_action_move_in_invoice_type'})]

    def _badge_src_time_off(self):
        """Time off requests to approve"""
        if not self._can_read('hr.leave') or not self.env.user.has_group('hr_holidays.group_hr_holidays_user'):
            return []
        domain = [('state', '=', 'confirm')]
        return [('hr_holidays.menu_hr_holidays_root', self.env['hr.leave'].search_count(domain),
                 self.env._("time off requests to approve"), False, {'model': 'hr.leave', 'domain': domain})]
