Ext.define('XYDYOA.view.sysMgr.RoleModuleList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.rolemodulelist',
    title:'角色列表',
	region: 'west',
	width: 400,
	frame: true,
	forceFit: true,
	store:'Role',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '保存角色',
			action: 'saveRole'
		  }],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [
			    {header: '角色ID', width: 40, dataIndex: 'role_id'},
			    {header: '角色名称', dataIndex: 'role_name'},
			    {header: '角色描述', dataIndex: 'role_desc'}
			];
        this.callParent(arguments);
    }
});
