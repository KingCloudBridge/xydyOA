Ext.define('XYDYOA.controller.xydy_0701', {
	extend : 'Ext.app.Controller',
	views : [ 'sysMgr.RoleList', 'sysMgr.EditRole' ],
	stores : [ 'Role' ],
	models : [ 'Role' ],
	refs : [{
		ref : "RoleList",
		selector : "rolelist"
		}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('rolelist'),Ext.widget('editrole'));
		me.getRoleList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getRoleList().down('button[action=addRole]').on('click',me.addRole,me);
		me.getRoleList().down('button[action=delRole]').on('click',me.deleteRoles,me);
		me.getRoleList().down('button[action=saveRole]').on('click',me.saveRole,me);
		me.getRoleList().on('itemclick',me.processItemClick,me);
		this.control({});
	},
	refresh : function(button) {
		var me = this;
		me.getRoleStore().load();
	},
	loadRoleForm : function(grid, record) {
		var view = Ext.widget('editrole');
		view.saveOrUpdate = '1';
		view.down('grid').loadRecord(record);
	},
	addRole : function(button) {
		var form = Ext.getCmp('roleForm');
		form.updateAction =  false;
		Ext.Array.each(form.query('textfield'), function(field){
			field.setValue('');
			field.resetOriginalValue();
		});
	},
	deleteRoles : function(button) {
		var me = this;
		var records = me.getRoleList().getSelectionModel().getSelection();		
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var roleIds = new Array();
			Ext.Array.each(records, function(record, index, records){
				roleIds.push(record.get('role_id'));
			});
			var requestConfig = {
				clientValidation : true,
				url : 'user/role/delete.action',
				params : {subSysId: 'xydy', roleIds: roleIds},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getRoleStore().load();
					}
					if (success == false) {
						var msg = ['删除失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	saveRole : function(button) {
		var me = this;
		var form = Ext.getCmp('roleForm').getForm();
		if(!form.isValid()){
			Ext.Msg.alert('提示','请检查各项必填内容!');
			return;
		}
		if(!form.isDirty()){
			Ext.Msg.alert('提示','您没有修改该角色内容，不需要保存!');
			return;
		}
		var url = 'user/role/save.action';
		if(form.owner.updateAction){
			url = 'user/role/update.action';
		}
		var submitValue = form.getValues();
		var jsonString = {};
		jsonString['subsys_id'] = 'xydy'; 
		jsonString['role_id'] = submitValue.role_id;
		jsonString['role_name'] = submitValue.role_name;
		jsonString['role_desc'] = submitValue.role_desc;
		Ext.Ajax.request({
			url: url,
			params: {jsonString: Ext.encode(jsonString)},
			callback: function(options, success, response){
				if(!success){
					Ext.Msg.alert('提示','保存信息出错!');
					return;
				}
				if(!form.owner.updateAction){
					form.findField('role_id').setValue(Ext.decode(response.responseText).roleId);
				}
				form.getFields().each(function(field){
					field.resetOriginalValue();
				});
				me.getRoleStore().load();
				sysTipsManage.statusError('<span style="color:green">保存角色成功</span>', true);
			}
		});
	},
	processItemClick:function(view, record, item, index, e) {
		var form = Ext.getCmp('roleForm').getForm();
		form.owner.updateAction = true;
		form.setValues( {
			role_id : record.get('role_id'),
			role_name : record.get('role_name'),
			role_desc : record.get('role_desc')
		});
		Ext.Array.each(form.owner.query('textfield'), function(field) {
			field.resetOriginalValue();
		});

	}

});

