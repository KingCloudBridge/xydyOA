Ext.define('XYDYOA.view.sysMgr.RoleList',{
	extend : 'Ext.grid.Panel',
	alias : 'widget.rolelist',
	title:'角色列表',
	region : 'center',
	width:400,
	frame : true,
	forceFit: true,
	store : 'Role',
	tbar : [ {
			xtype : 'button',
			text : '刷新',
			action : 'refresh'
		}, {
			xtype : 'button',
			text : '添加角色',
			action : 'addRole'
		}, {
			xtype : 'button',
			text : '删除角色',
			action : 'delRole'
		}, {
			xtype : 'button',
			text : '保存角色',
			action : 'saveRole'
		}],
	selModel: { selType:'checkboxmodel' },
	initComponent : function() {
		this.columns = [
					    {header: '角色编码', width: 40, dataIndex: 'role_id'},
					    {header: '角色名称', dataIndex: 'role_name'},
					    {header: '角色描述', dataIndex: 'role_desc'}
					];
		this.callParent(arguments);
	}
});

