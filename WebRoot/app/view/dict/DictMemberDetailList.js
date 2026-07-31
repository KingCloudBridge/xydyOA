Ext.define('XYDYOA.view.dict.DictMemberDetailList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictmemberdetaillist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictMemberDetail',
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictMemberDetail',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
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
						xtype: 'templatecolumn',
						id: 'operation1',
						text: '添加',
						align: 'center',
						tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">添加成员</a>'
					},{ 
						xtype: 'templatecolumn',
						id: 'operation2',
						text: '删除',
						align: 'center',
						tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">删除成员</a>'
					}];
        this.callParent(arguments);
    }
});
