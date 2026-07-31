Ext.define('XYDYOA.view.sysMgr.EditRole', {
	extend : 'Ext.form.Panel',
	alias : 'widget.editrole',
	region : 'east',
	title : '编辑角色',
	bodyStyle : 'padding:20px',
	id : 'roleForm',
	frame : true,
	initComponent : function() {
		this.items= [{
			xtype : 'textfield',
			name : 'role_id',
			labelWidth : 60,
			fieldLabel : '角色编码',
			readOnly : true
		}, {
			xtype : 'textfield',
			name : 'role_name',
			labelWidth : 60,
			fieldLabel : '角色名称',
			allowBlank : false,
			blankText : '该项为必填项'
		}, {
			xtype : 'textfield',
			name : 'role_desc',
			labelWidth : 60,
			fieldLabel : '角色描述',
			allowBlank : false,
			blankText : '该项为必填项'
		}];
		this.callParent(arguments);
	}
});
