Ext.define('XYDYOA.view.material.PurchaseOrderDetailList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.purchaseorderdetaillist',
    region: 'south',
    flex: 1,
	layout : 'fit',
	frame : true,
	store : 'MPurchaseOrderDetail',
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
					    },{
							header : "名称",
							dataIndex : 'name',
							width : 200,
							align : 'center'
						},{
							header : "规格",
							dataIndex : 'spec',
							width : 200,
							align : 'center'
						},{
							header : "数量",
							dataIndex : 'amount',
							width : 50,
							align : 'center'
						},{
							header : "剩余数量",
							dataIndex : 'remain_amount',
							width : 50,
							align : 'center'
						},{
							header : "单位",
							dataIndex : 'unit',
							width : 30,
							align : 'center'
						},{
							header : "当前状态",
							dataIndex : 'finish_flag',
							width : 80,
							align : 'center',
							renderer : function(value) {
								switch (value) {
								case '0':
									return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未完成</sapn>';
								case '1':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">部分完成</sapn>';
								case '2':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">完成</sapn>';
								default:
									return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
								}
							}
						}];
        this.callParent(arguments);
	}
});
