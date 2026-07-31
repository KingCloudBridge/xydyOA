/**
 * 模块功能：用户角色管理 fangshaolei 2013-08-28
 */
Ext.define('XYDYOA.controller.xydy_0704', {
	extend : 'Ext.app.Controller',
	views : [ 'sysMgr.UserRoleList', 'sysMgr.EditUserRole' ],
	stores : [ 'EmployeeData', 'Role', 'User' ],
	models : [ 'Common', 'Role', 'User' ],
	requires: [
           'XYDYOA.store.EmployeeData'
       ],
	refs : [{
		ref : "userRoleList",
		selector : "userrolelist"
	},{
		ref : "editUserRole",
		selector : "edituserrole"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('userrolelist'));
		currModulePage.add(Ext.widget('edituserrole'));
		
		me.getEditUserRole().down('textfield[name=user_id]').on('blur',me.checkUsername,me);
		me.getEditUserRole().down('textfield[name=rePassword]').on('blur',me.checkPassword,me);
		
		me.getUserRoleList().on('itemclick',me.processItemClick,me);
		me.getUserRoleList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getUserRoleList().down('button[action=addUser]').on('click',me.addUser,me);
		me.getUserRoleList().down('button[action=deleteUser]').on('click',me.deleteUser,me);
		me.getUserRoleList().down('button[action=saveUser]').on('click',me.saveUser,me);
		
		this.control({ });
	},
	// 刷新
	refresh : function() {
		var store=this.getUserStore();
		store.currentPage=1;
		store.load();
	},
	// 添加用户
	addUser : function() {
		var form = Ext.getCmp('userForm');
		form.checkUsername = false
		form.updateAction = false;
		form.getForm().findField('user_id').setReadOnly(false);
		form.getForm().getFields().each(function(field) {
			field.setValue('');
			field.resetOriginalValue();
		});
		form.form.findField('insertorupdate').setValue('insert');
	},
	// 删除用户
	deleteUser : function(button) {
		var me=this;
		var mainGrid=button.up('grid');
		if (!mainGrid.getSelectionModel().hasSelection()) {
			Ext.Msg.alert('提示', '请选择要删除的用户!');
			return;
		}
		var records = mainGrid.getSelectionModel().getSelection();
		var userIds = new Array();
		Ext.Array.each(records, function(record, index, records) {
			userIds.push(record.get('user_id'));
		});
		Ext.Ajax.request( {
			url : 'user/user/delete.action',
			params : {
				subSysId : Ext.util.Cookies.get('subSysId'),
				userIds : userIds
			},
			callback : function(options, success, response) {
				if (!success) {
					Ext.Msg.alert('提示', '删除信息出错!');
					return;
				}
				me.getUserStore().load();
				sysTipsManage.statusError(
						'<span style="color:green">删除用户成功</span>', true);
			}
		});
	},
	// 保存用户
	saveUser : function() {
		var me = this;
		var form = Ext.getCmp('userForm').getForm();
		var url = 'user/user/save.action';
		if (!form.isValid()) {
			Ext.Msg.alert('提示', '请检查各项必填内容!');
			return;
		}
		if (!form.isDirty()) {
			Ext.Msg.alert('提示', '您没有修改该角色内容，不需要保存!');
			return;
		}
		if (form.findField('useridMsg').getValue()=='已存在，请更换') {
			 Ext.Msg.alert('提示', '您填写的用户名已被占用，请更换一个试试!');
			 return;
		}
		if (form.findField('pwdMsg').getValue()=='两次密码不一致') {
			 Ext.Msg.alert('提示', '请检查您输入的密码!');
			 return;
		}
		var submitValue = form.getValues();
		
		var url="";
		if(submitValue.insertorupdate=="update")
			url="user/user/update.action";
		else
			url="user/user/save.action";
		delete submitValue['insertorupdate'];
		
		var jsonString = {};
		jsonString['subsys_id'] = Ext.util.Cookies.get('subSysId');
		jsonString['user_id'] = submitValue.user_id;
		jsonString['user_mi'] = submitValue.user_mi;
		jsonString['pass_word'] = submitValue.pass_word;
		var roleId = submitValue.roleId;
		Ext.Ajax.request( {
			url : url,
			params : {
				jsonString : Ext.encode(jsonString),
				roleId : roleId
			},
			callback : function(option, success, response) {
				if (success) {
					form.getFields().each(function(field) {
						field.resetOriginalValue();
					});
					me.getUserStore().load();
					sysTipsManage.statusError(
							'<span style="color:green">保存用户成功</span>', true);
				} else {
					Ext.Msg.alert('提示', '保存用户失败！');
				}
			}
		});
	},
	// 检查用户名是否被占用
	checkUsername : function() {
		var form = Ext.getCmp('userForm').getForm();
		var submitValue = form.getValues();
		if(submitValue.insertorupdate!="update"){
			Ext.Ajax.request( {
				url : 'user/user/checkUsername.action',
				params : {
					subSysId : Ext.util.Cookies.get('subSysId'),
					username : form.findField('user_id').getValue()
				},
				callback : function(option, success, response) {
					if (success) {
						if (Ext.decode(response.responseText).available) {
							form.owner.checkUsername = true;
							form.findField('useridMsg').setValue('');
						} else {
							form.owner.checkUsername = false;
							form.findField('useridMsg').setValue('已存在，请更换');
						}
					}
				}
			});
		}
	},
	// 检查用户密码
	checkPassword : function(field) {
		var form = Ext.getCmp('userForm').getForm();
		var password = Ext.String.trim(form.findField('pass_word').getValue());
		var rePassword = Ext.String.trim(form.findField('rePassword').getValue());
		if (password == rePassword) {
			if (password == "") {
				if (form.owner.updateAction) {
					form.findField('pwdMsg').setValue('密码为空时，表示不修改密码');
					return true;
				}
				form.findField('pwdMsg').setValue('密码不能为空');
				return false;
			}
			form.findField('pwdMsg').setValue('');
			return true;
		} else {
			form.findField('pwdMsg').setValue('两次密码不一致');
			return false;
		}
	},
	// 处理 Grid 单击事件
	processItemClick : function(view, record, item, index, e) {
		var employeeStore=this.getEmployeeDataStore();
		Ext.Ajax.request( {
			url : 'user/user/getRoleId',
			params : {
				subSysId : Ext.util.Cookies.get('subSysId'),
				username : record.get('user_id')
			},
			callback : function(option, success, response) {
				if (success) {
					var form = Ext.getCmp('userForm').getForm();
					var roleId = Ext.decode(response.responseText).roleId;
//					form.owner.updateAction = true;
					form.findField('pwdMsg').setValue('密码为空时，表示不修改密码');
					form.findField('useridMsg').setValue('');
					form.findField('user_id').setReadOnly(true);
					form.findField('user_id').setValue(record.get('user_id'));
					form.findField('pass_word').setValue('');
					form.findField('rePassword').setValue('');
					form.findField('roleId').select(roleId);
					var index = employeeStore.findExact('code', record.get('user_mi'));
					if (index == -1) {
						form.findField('user_mi_name').setValue('----');
						form.findField('user_mi').setValue('----');
					} else {
						var employee = employeeStore.getAt(index);
						form.findField('user_mi_name').setValue(employee.get('name'));
						form.findField('user_mi').setValue(employee.get('code'));
					}
					form.getFields().each(function(field) {
						field.resetOriginalValue();
					});
					form.findField('insertorupdate').setValue('update');
					sysTipsManage.statusError(
							'<span style="color:green">加载用户角色成功</span>', true);
				} else {
					Ext.Msg.alert('提示', '加载用户角色失败！');
				}
			}
		});
	}
});