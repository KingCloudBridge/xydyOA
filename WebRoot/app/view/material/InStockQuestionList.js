Ext.define('XYDYOA.view.material.InStockQuestionList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.instockquestionlist',
	region : 'east',
	title : '入库问题记录',
	layout : 'fit',
	columnLines : true,
	frame : true,
	store : 'MInStockQuestion',
    initComponent: function() {
        this.columns = [{
							header : "名称",
							dataIndex : 'name',
							align : 'center'
				        },{
							header : "实际到货数量",
							dataIndex : 'actual_amount',
							align : 'center'
				        },{
							header : "订购数量",
							dataIndex : 'order_amount',
							align : 'center'
				        },{
							header : "差异数",
							dataIndex : 'diffent_data',
							align : 'center'
				        },{
							header : "库管",
							dataIndex : 'stock_admin_name',
							align : 'center'
				        },{
							header : "备注",
							dataIndex : 'memo',
							align : 'center'
				        }];
        this.callParent(arguments);
	}
});
