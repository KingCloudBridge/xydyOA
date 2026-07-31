Ext.define('XYDYOA.view.sysMgr.UserRoleList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.userrolelist',
	region : 'center',
	title : '用户列表',
	columnLines : true,
	frame : true,
	store : 'User',
	selType : "checkboxmodel",
	selModel : {
		injectCheckbox : 0,
		mode : "SINGLE",
		checkOnly : false
	},
	tbar : [ {
		xtype : 'button',
		text : '刷新',
		action : 'refresh'
	}, {
		xtype : 'button',
		text : '添加用户',
		action : 'addUser'
	}, {
		xtype : 'button',
		text : '删除用户',
		action : 'deleteUser'
	}, {
		xtype : 'button',
		text : '保存用户',
		action : 'saveUser'
	} ],
	bbar : [ {
		xtype : 'pagingtoolbar',
	store: 'User',
	displayInfo: true
    }],
    initComponent : function() {
		this.columns = [ {
			header : "员工编码",
			flex : 1,
			dataIndex : 'user_id'
		}, {
			header : "员工姓名",
			flex : 1,
			dataIndex : 'emp_name'
		}, {
			header : "部门",
			flex : 1,
			dataIndex : 'dept_name'
		} ];
		this.callParent(arguments);
    }
});