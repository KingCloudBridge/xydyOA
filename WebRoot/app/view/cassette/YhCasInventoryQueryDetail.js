Ext.define('XYDYOA.view.cassette.YhCasInventoryQueryDetail',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhcasinventoryquerydetail',
	region: 'center',
	columnLines: true,
	frame: true,
	store: 'YhCasInventoryQueryDetail',
	selModel: {selType:'checkboxmodel'},
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCasInventoryQueryDetail',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '日期',
			align: 'center',
			flex: 2,
			dataIndex: 'acct_date',
			renderer : function(value) {
						if (value != null){
						 return Ext.Date.format(new Date(value),"Y-m-d H:m");
						} else {
							return '';
						}
					}
		},{
			header: '业务类型',
			align: 'center',
			flex: 2,
			dataIndex: 'name',
//			renderer : function(value) {
//				switch (value) {
//					case '1':
//						return "入库";
//					case '2':
//						return "出库";
////					case '3':
////						return "借用";
////					case '4':
////						return "报残";
//					default:
//						return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
//				}
//			}	
		},{
			header: '数量',
			align: 'center',
			flex: 1,
			dataIndex: 'acct_qty'
		},{
			header: '出入库单据号',
			align: 'center',
			flex: 2,
			dataIndex: 'voucher_no'
		},{
			header: '订单号',
			align: 'center',
			flex: 2,
			dataIndex: 'order_no'
		},{
			header: '备注',
			align: 'center',
			flex: 2,
			dataIndex: 'acct_desc'
		}];
		this.callParent(arguments);
	}
})