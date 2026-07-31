Ext.define('XYDYOA.view.dict.DictDeptList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictdeptlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictDept',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '添加字典',
			action: 'addDept'
		  },{
			xtype: 'button', 
			text: '修改字典',
			action: 'updateDept'
		  },{
			xtype: 'button', 
			text: '删除字典',
			action: 'delDept'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictDept',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "部门编码",
						align : 'center',
						width : 100,
						dataIndex : 'code'
					}, {
						header : "部门名称",
						width : 180,
						align : 'center',
						dataIndex : 'name'
					}, {
						header : "拼音编码",
						align : 'center',
						width : 100,
						dataIndex : 'py_code'
					}, {
						header : "自定义编码",
						align : 'center',
						width : 100,
						dataIndex : 'd_code'
					}, {
						header : "启用",
						align : 'center',
						width : 60,
						dataIndex : 'deleted_flag',
						renderer : function(value) {
							if (value === '1') {
								return "<span style='color:red;font-weight:bold;'>停用</sapn>";
							}
							return "<span style='color:green;font-weight:bold;'>启用</sapn>";
						}
					}];
        this.callParent(arguments);
    }
});
