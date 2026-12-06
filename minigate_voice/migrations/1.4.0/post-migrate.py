# 1.4.0 adds the groups «User: speak and listen» and «Manager: voices from recordings».
# The groups base.group_user and base.group_system are not updated by other modules on an upgrade (Odoo keeps
# them as they are), so give the new groups to every employee and every settings administrator here.
from odoo import api


def migrate(cr, version):
    env = api.Environment(cr, 1, {})
    env.ref("base.group_user").write({"implied_ids": [(4, env.ref("minigate_voice.group_voice_user").id)]})
    env.ref("base.group_system").write({"implied_ids": [(4, env.ref("minigate_voice.group_voice_manager").id)]})
