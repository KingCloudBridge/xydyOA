Ext.define('XYDYOA.view.material.InStockDetailTempList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.instockdetailtemplist',
    region: 'south',
    flex: 1,
	layout : 'fit',
	frame : true,
	store : 'MInStockDetail',
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "名称",
							dataIndex : 'name',
							width : 200,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 200,
							align : 'center'
				        },{
							header : "订单数量",
							dataIndex : 'order_amount',
							align : 'center'
				        },{
							header : "入库数量",
							dataIndex : 'in_amount',
							align : 'center'
				        },{
							header : "单位",
							dataIndex : 'unit',
							align : 'center'
				        },{
							header : "批号",
							dataIndex : 'lot_no',
							align : 'center'
				        },{
							header : "效期",
							dataIndex : 'exp_date',
							align : 'center'
				        }];
        this.callParent(arguments);
	}
});
