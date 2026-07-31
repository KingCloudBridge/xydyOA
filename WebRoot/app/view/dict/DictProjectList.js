Ext.define('XYDYOA.view.dict.DictProjectList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictprojectlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictProject',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '添加字典',
			action: 'addProject'
		  },{
			xtype: 'button', 
			text: '修改字典',
			action: 'updateProject'
		  },{
			xtype: 'button', 
			text: '删除字典',
			action: 'delProject'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictProject',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "产品编码",
						align : 'center',
						width : 100,
						dataIndex : 'code'
					}, {
						header : "产品名称",
						width : 180,
						align : 'center',
						dataIndex : 'name'
					},{
						header : "产品厂家",
						width : 280,
						align : 'center',
						dataIndex : 'product_manufacturers'
					},{
						header : "授权书内容",
						width : 280,
						align : 'center',
						dataIndex : 'agency_auth'
					},  {
						header : "备注",
						width : 280,
						align : 'center',
						dataIndex : 'memo'
					},{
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
