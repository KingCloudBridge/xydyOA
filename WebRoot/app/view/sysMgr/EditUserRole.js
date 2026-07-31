Ext.define('XYDYOA.view.sysMgr.EditUserRole', {
    extend: 'Ext.form.Panel',
    alias : 'widget.edituserrole',
    id : 'userForm',
    region : 'east',
	title : '编辑用户',
	width : '40%',
	frame :true,
    initComponent : function() {
		this.items = [ {
			xtype : 'hidden',
			name : 'insertorupdate'
		}, {
			xtype : 'textfield',
			name : 'user_id',
			fieldLabel : '用户ID',
			allowBlank : false,
			blankText : '该项为必填项',
		}, {
			xtype : 'displayfield',
			name : 'useridMsg',
			colspan : 2,
			width : null,
			fieldStyle : 'padding-left:64px;color:blue;font-size:11px;'
		}, {
			xtype : 'selector',
			id: 'user_mi_name',
			fieldLabel : '员工姓名',
			gridTitle : '人员列表',
			gridWidth : 250,
			gridHeight : 300,
			name : 'name',
			hiddenName : 'user_mi',
			store : Ext.create('XYDYOA.store.EmployeeData'),
			allowBlank : false,
			blankText : '该项为必填项'
		}, {
			xtype : 'textfield',
			name : 'pass_word',
			inputType : 'password',
			fieldLabel : '密码',
		}, {
			xtype : 'textfield',
			name : 'rePassword',
			inputType : 'password',
			fieldLabel : '重复密码',
		}, {
			xtype : 'displayfield',
			name : 'pwdMsg',
			colspan : 2,
			width : null,
			fieldStyle : 'padding-left:64px;color:blue;font-size:11px;'
		}, {
			xtype : 'combo',
			name : 'roleId',
			fieldLabel : '用户角色',
			editable : false,
			store : 'Role',
			displayField : 'role_name',
			valueField : 'role_id',
			queryMode : 'local',
			allowBlank : false,
			blankText : '该项为必填项'
		} ];

        this.callParent(arguments);
    }
});