Ext.define('XYDYOA.view.medicine.DictCasCodeList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcascodelist',
	region : 'east',
	columnLines : true,
	width:'86%',
	frame : true,
	store : 'DictCasCode',
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictCasCode',
		displayInfo: true
	}],
    initComponent: function() {
        this.columns = [{
			header : "编号",
			dataIndex : 'code',
			align : 'left',
			flex : 1
		},{
			header : "名称",
			dataIndex : 'name',
			align : 'left',
			flex : 1
		},{
			header : "拼音码",
			dataIndex : 'py_code',
			align : 'left',
			flex : 1
		},{
			header : "备注",
			dataIndex : 'dict_desc',
			align : 'left',
			flex : 1
		}];
        this.callParent(arguments);
    }
});
