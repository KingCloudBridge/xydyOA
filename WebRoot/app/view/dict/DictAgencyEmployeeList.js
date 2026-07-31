Ext.define('XYDYOA.view.dict.DictAgencyEmployeeList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictagencyemployeelist',
	region : 'center',
	columnLines : true,
	height : 380,
	width : '40%',
	frame : true,
	store : 'DictAgencyEmployee',
	tbar: [{
			xtype: 'button', 
			text: '刷新',
			action: 'refresh'		
		  },
		  '-',
		  {
			xtype: 'button',
			text: '添加人员',
			action: 'addEmp'
		},
			'-',
		{
			xtype: 'button',
			text: '删除人员',
			action: 'delEmp'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictAgencyEmployee',
	        displayInfo: true
    }],
    initComponent: function() {
		this.columns = [{
						header : "ID",
						align : 'center',
						flex : 1,
						dataIndex : 'emp_code'
					}, {
						header : "名称",
						flex : 4,
						align : 'center',
						dataIndex : 'emp_name'
					}, {
						header : "职位",
						align : 'center',
						flex : 4,
						dataIndex : 'position' 
					}];
						
        this.callParent(arguments);
    }
});