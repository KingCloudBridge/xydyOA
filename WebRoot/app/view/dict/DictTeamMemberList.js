Ext.define('XYDYOA.view.dict.DictTeamMemberList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictteammemberlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictTeamMember',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '新建团队',
			action: 'add'
		  },{
			xtype: 'button', 
			text: '修改团队',
			action: 'update'
		  },{
			xtype: 'button', 
			text: '删除团队',
			action: 'del'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictTeamMember',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "项目编码",
						align : 'center',
						width : 100,
						dataIndex : 'team_code'
					}, {
						header : "团队名称",
						align : 'center',
						width : 100,
						dataIndex : 'team_name'
					}, {
						header : "成员名称",
						align : 'center',
						width : 100,
						dataIndex : 'emp_name'
					}, {
						header : "角色描述",
						align : 'center',
						width : 100,
						dataIndex : 'role_desc'
					}, {
						header : "拼音简码",
						align : 'center',
						width : 100,
						dataIndex : 'py_code'
					}];
        this.callParent(arguments);
    }
});
