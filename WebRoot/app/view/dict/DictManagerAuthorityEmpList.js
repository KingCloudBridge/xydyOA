Ext.define('XYDYOA.view.dict.DictManagerAuthorityEmpList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictmanagerauthorityemplist',
    title : '员工列表',
	region : 'east',
	columnLines : true,
	height : 380,
	width : '40%',
	frame : true,
	store : 'DictManagerAuthorityEmp',
	tbar: [{
			xtype: 'button', 
			text: '刷新',
			action: 'refresh'		
		},'-',{
			xtype : 'selector',
			name : 'emp_name',
			fieldLabel : '员工',
			hiddenName : 'emp_code',
			value:"",
			labelWidth: 40,
	//		labelPad: 2,
	//		grow: true,
			store : Ext.create('XYDYOA.store.EmployeeData')
		},'-',{
			xtype: 'button',
			text: '添加员工',
			action: 'addEmployee'
		},'-',{
			xtype: 'button',
			text: '删除员工',
			action: 'delEmployee'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictManagerAuthorityEmp',
	        displayInfo: true
    }],
    initComponent: function() {
		this.columns = [{
						header : "ID",
						align : 'center',
						flex : 1,
						dataIndex : 'emp_code'
					}, {
						header : "员工名称",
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