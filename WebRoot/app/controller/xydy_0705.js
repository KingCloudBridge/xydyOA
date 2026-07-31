Ext.define('XYDYOA.controller.xydy_0705', {
	extend : 'Ext.app.Controller',
	views : [ 'sysMgr.RoleUser', 'sysMgr.UserRole' ],
	stores : [ 'Role', 'UserRole' ],
	models : [ 'Role', 'UserRole' ],
	refs : [ {
		ref : "roleUser",
		selector : "roleuser"
	} ],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('roleuser'), Ext.widget('userrole'));

		me.getRoleUser().down('button[action=refresh]').on('click',me.refresh,me);
		me.getRoleUser().down('button[action=preview]').on('click',me.preview,me);
		me.getRoleUser().on('itemclick',me.processItemClick,me);
		this.control({});
	},
	refresh : function(button) {
		var me = this;
		me.getRoleStore().load( {
			callback : function(records, operation, success) {
				if (!Ext.isEmpty(records)) {
					me.getUserRoleStore().load( {
						params : {
							roleId : records[0].get('role_id')
						}
					});
				}
			}
		});
	},
	preview : function() {
		var me = this;
		var record = me.getRoleUser().getSelectionModel().getLastSelected();
		if (record === null || record == '') {
			Ext.Msg.alert('提示：', '请先选择对应的角色');
			return;
		}
		var roleId = record.get('role_id');
		var ReportInfo = {
			"report_name" : '000',
			"params" : [ {
				param_name : 'roleId',
				param_value : roleId
			} ]
		};
		var PrintInfo;
		try {
			ReportUtil.execPreviewReport(Ext.encode(ReportInfo), PrintInfo);
		} catch (ex) {
			alert("发生错误：" + ex.name + " " + ex.message);
		}
	},
	processItemClick : function(view, record, item, index, e) {
		var me = this;
		var store = me.getUserRoleStore();
		store.load( {
			params : {
				subSysId : 'xydy',
				roleId : record.get('role_id')
			}
		});
		sysTipsManage.statusError('<span style="color:green">加载用户成功</span>',
				true);
	}
});
