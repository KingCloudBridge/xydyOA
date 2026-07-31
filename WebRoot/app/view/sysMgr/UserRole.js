Ext.define('XYDYOA.view.sysMgr.UserRole', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.userrole',
	region : 'east',
	width:300,
	frame : true,
	store : 'UserRole',
	initComponent : function() {
		this.columns = [ {
			header : '员工编码',
			dataIndex : 'user_id'
		}, {
			header : '员工姓名',
			dataIndex : 'emp_name'
		}, {
			header : '所属部门',
			dataIndex : 'dept_name'
		} ];
		this.callParent(arguments);
	}
});
