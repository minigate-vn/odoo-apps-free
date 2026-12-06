"""Menu Badges: the number shown = the lines of the popup = the records opened by a click."""
from datetime import timedelta
from unittest.mock import patch

from odoo import fields
from odoo.tests import TransactionCase, new_test_user, tagged


@tagged('post_install', '-at_install')
class TestMenuBadge(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        groups = ['base.group_user']
        for g in ('sales_team.group_sale_salesman', 'project.group_project_user'):
            if cls.env.ref(g, raise_if_not_found=False):
                groups.append(g)
        cls.user = new_test_user(cls.env, login='mgb_user', name='Badge User', groups=','.join(groups), tz='Asia/Ho_Chi_Minh')
        cls.Badge = cls.env['minigate.menu.badge'].with_user(cls.user)
        cls.today = cls.Badge._today()[2]

    def apps(self):
        return self.Badge.get_badges()['apps']

    def count(self, xmlid):
        return (self.apps().get(xmlid) or {}).get('count', 0)

    def assert_line_opens_what_it_counts(self, line):
        if line.get('model'):
            self.assertTrue(line['count'] > 0)
            n = self.env[line['model']].with_user(self.user).search_count(line['domain'])
            if not line['label'].startswith(('overdue activities on', 'activities due today on')):
                self.assertEqual(n, line['count'], line['label'])
            return n
        return None

    # ------------------------------------------------------------------ general
    def test_number_is_sum_of_lines_and_each_line_opens_its_records(self):
        if 'project.task' not in self.env:
            self.skipTest('project not installed')
        project = self.env['project.project'].create({'name': 'Badge project'})
        for i in range(3):
            self.env['project.task'].create({'name': f'Late {i}', 'project_id': project.id, 'user_ids': [(6, 0, self.user.ids)],
                                             'date_deadline': fields.Datetime.now() - timedelta(days=1)})
        for xmlid, app in self.apps().items():
            self.assertEqual(app['count'], sum(line['count'] for line in app['lines']), xmlid)
            self.assertEqual(len(app['details']), len(app['lines']))
            for line in app['lines']:
                self.assert_line_opens_what_it_counts(line)

    def test_refresh_setting(self):
        self.assertEqual(self.Badge.get_badges()['refresh'], 2)
        self.env['minigate.menu.badge']._param('minigate_menu_badge.refresh_minutes', '5')
        self.assertEqual(self.Badge.get_badges()['refresh'], 5)

    def test_one_broken_source_does_not_break_the_others(self):
        if 'project.task' not in self.env:
            self.skipTest('project not installed')
        project = self.env['project.project'].create({'name': 'Badge project'})
        self.env['project.task'].create({'name': 'Late', 'project_id': project.id, 'user_ids': [(6, 0, self.user.ids)],
                                         'date_deadline': fields.Datetime.now() - timedelta(days=1)})
        with patch.object(type(self.env['minigate.menu.badge']), '_badge_src_discuss', side_effect=ValueError('broken')):
            apps = self.apps()
        self.assertEqual(apps['project.menu_main_pm']['count'], 1)
        self.assertNotIn('mail.menu_root_discuss', apps)

    def test_settings_switch_a_source_off(self):
        if 'project.task' not in self.env:
            self.skipTest('project not installed')
        project = self.env['project.project'].create({'name': 'Badge project'})
        self.env['project.task'].create({'name': 'Late', 'project_id': project.id, 'user_ids': [(6, 0, self.user.ids)],
                                         'date_deadline': fields.Datetime.now() - timedelta(days=1)})
        self.assertEqual(self.count('project.menu_main_pm'), 1)
        settings = self.env['res.config.settings'].create({})
        self.assertTrue(settings.mgb_tasks)
        settings.mgb_tasks = False
        settings.execute()
        self.assertEqual(self.count('project.menu_main_pm'), 0)
        self.assertFalse(self.env['res.config.settings'].create({}).mgb_tasks)

    # ------------------------------------------------------------------ activities
    def test_overdue_activities_say_on_how_many_records_and_open_those_records(self):
        partner_model = self.env['ir.model']._get('res.partner')
        a = self.env['res.partner'].create({'name': 'Company A'})
        b = self.env['res.partner'].create({'name': 'Company B'})
        self.env['res.partner'].create({'name': 'Company C (no activity)'})
        todo = self.env.ref('mail.mail_activity_data_todo')
        for rec, day in ((a, -2), (a, -1), (b, -1), (b, 0), (b, 5)):
            self.env['mail.activity'].create({'res_model_id': partner_model.id, 'res_id': rec.id, 'activity_type_id': todo.id,
                                              'user_id': self.user.id, 'date_deadline': self.today + timedelta(days=day)})
        apps = self.apps()
        lines = [line for app in apps.values() for line in app['lines'] if line['label'].endswith(f'({partner_model.name})')]
        if not lines:
            self.skipTest('Contacts app not visible to the test user')
        late = next(line for line in lines if line['label'].startswith('overdue'))
        due = next(line for line in lines if line['label'].startswith('activities due today'))
        self.assertEqual((late['count'], late['urgent']), (3, True))
        self.assertIn('on 2 record(s)', late['label'])
        self.assertEqual(self.env[late['model']].with_user(self.user).search(late['domain']), a | b)
        self.assertEqual((due['count'], due['urgent']), (1, False), "the activity in 5 days is not counted")
        self.assertEqual(self.env[due['model']].with_user(self.user).search(due['domain']), b)

    # ------------------------------------------------------------------ tasks
    def test_tasks_in_folded_stage_or_closed_are_not_counted(self):
        if 'project.task' not in self.env:
            self.skipTest('project not installed')
        project = self.env['project.project'].create({'name': 'Badge project'})
        doing = self.env['project.task.type'].create({'name': 'Doing', 'project_ids': [(4, project.id)]})
        done = self.env['project.task.type'].create({'name': 'Done', 'fold': True, 'project_ids': [(4, project.id)]})
        late = fields.Datetime.now() - timedelta(days=1)
        Task = self.env['project.task']
        Task.create({'name': 'Counted', 'project_id': project.id, 'stage_id': doing.id, 'user_ids': [(6, 0, self.user.ids)], 'date_deadline': late})
        Task.create({'name': 'Folded', 'project_id': project.id, 'stage_id': done.id, 'user_ids': [(6, 0, self.user.ids)], 'date_deadline': late})
        Task.create({'name': 'Closed', 'project_id': project.id, 'stage_id': doing.id, 'user_ids': [(6, 0, self.user.ids)],
                     'date_deadline': late, 'state': '1_done'})
        Task.create({'name': 'Later', 'project_id': project.id, 'stage_id': doing.id, 'user_ids': [(6, 0, self.user.ids)],
                     'date_deadline': fields.Datetime.now() + timedelta(days=9)})
        app = self.apps()['project.menu_main_pm']
        line = app['lines'][0]
        self.assertEqual((app['count'], app['urgent']), (1, True))
        self.assertEqual(Task.with_user(self.user).search(line['domain']).mapped('name'), ['Counted'])

    def test_line_points_to_a_sub_menu_with_its_path(self):
        if 'project.task' not in self.env:
            self.skipTest('project not installed')
        project = self.env['project.project'].create({'name': 'Badge project'})
        self.env['project.task'].create({'name': 'Late', 'project_id': project.id, 'user_ids': [(6, 0, self.user.ids)],
                                         'date_deadline': fields.Datetime.now() - timedelta(days=1)})
        app = self.apps()['project.menu_main_pm']
        line = app['lines'][0]
        self.assertNotEqual(line['menu_id'], self.env.ref('project.menu_main_pm').id)
        self.assertEqual(line['menu_path'][-1], line['menu_id'])
        self.assertTrue(line['where'])
        for mid in line['menu_path']:
            self.assertEqual(app['menus'][mid], line['count'])

    # ------------------------------------------------------------------ rights
    def test_only_apps_the_user_can_see(self):
        if 'crm.lead' not in self.env:
            self.skipTest('crm not installed')
        self.env['crm.lead'].create({'name': 'Nobody owns me', 'type': 'lead', 'user_id': False})
        plain = new_test_user(self.env, login='mgb_plain', groups='base.group_user')
        self.assertNotIn('crm.crm_menu_root', self.env['minigate.menu.badge'].with_user(plain).get_badges()['apps'])
        self.assertIn('crm.crm_menu_root', self.apps())
