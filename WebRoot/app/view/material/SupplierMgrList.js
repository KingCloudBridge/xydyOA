Ext.define('XYDYOA.view.material.SupplierMgrList',{
	extend: 'Ext.grid.Panel',
	alias : 'widget.suppliermgrlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'MSupplier',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '添加字典',
			action: 'addSupplier'
		  },{
			xtype: 'button', 
			text: '修改字典',
			action: 'updateSupplier'
		  },{
			xtype: 'button', 
			text: '删除字典',
			action: 'delSupplier'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'MSupplier',
	        displayInfo: true
    }],
    features: [{ftype:'grouping'}],
    initComponent: function() {
        this.columns = [
//                        {
//						header : "主键",
//						align : 'center',
//						width : 30,
//						dataIndex : 'id'
//					}, 
//					{
//						header : "分类",
//						width : 180,
//						align : 'center',
//						dataIndex : 'kind'
//					},
					{
						header : "名称",
						width : 180,
						align : 'center',
						dataIndex : 'name'
					},{
						header : "内部名称",
						width : 180,
						align : 'center',
						dataIndex : 'alias'
					},{
						header : "规格",
						align : 'center',
						width : 180,
						dataIndex : 'spec'
					},{
						header : "数量",
						align : 'center',
						width : 180,
						dataIndex : 'amount'
					},{
						header : "单位",
						align : 'center',
						width : 60,
						dataIndex : 'unit'
					},{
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
					}, {
						header : "备注",
						align : 'center',
						width : 100,
						dataIndex : 'unit'
					}];
        this.callParent(arguments);
    }
});
