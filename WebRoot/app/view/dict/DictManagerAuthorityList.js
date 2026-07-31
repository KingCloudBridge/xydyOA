Ext.define('XYDYOA.view.dict.DictManagerAuthorityList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictmanagerauthoritylist',
	region : 'center',
	columnLines : true,
	height : 380,
	width : '60%',
	frame : true,
	store : 'DictManagerAuthority',
	tbar: [{
			xtype: 'button', 
			text: '刷新',
			action: 'refresh'		
		  },'-',{
			xtype: 'button',
			text: '添加经理',
			action: 'addManager'
		},'-',{
			xtype: 'button',
			text: '删除经理',
			action: 'delManager'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictManagerAuthority',
	        displayInfo: true
    }],
    initComponent: function() {
		this.columns = [{
						header : "ID",
						align : 'center',
						flex : 1,
						dataIndex : 'manager_code'
					}, {
						header : "经理名称",
						flex : 4,
						align : 'center',
						dataIndex : 'manager_name'
					}, {
						header : "职位",
						align : 'center',
						flex : 4,
						dataIndex : 'position' 
					}];
						
        this.callParent(arguments);
    }
});