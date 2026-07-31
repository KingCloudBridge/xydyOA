Ext.define('XYDYOA.view.cassette.YhCassettePurchaseInfoApprovedList',{
	extend: 'Ext.grid.Panel',
	title: '<span class="commoncss">已审批订单详情</span>',
	alias: 'widget.yhcassettepurchaseinfoapprovedlist',
   region: 'center',
//   width: 500,
//   height : '50%',
	frame: true,
	store: 'YhCassettePurchaseInfoApproved',
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCassettePurchaseInfoApproved',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '采购单ID',
			align: 'right',
			flex: 2,
			dataIndex: 'purchase_id'
		},{
			header: '采购单NO',
			align: 'right',
			flex: 1,
			dataIndex: 'purchase_no',
			hidden : true
		},{
			header: '采购日期',
			align: 'right',
			flex: 1,
			dataIndex: 'purchase_date'
		},{
			header: '采购人员',
			align: 'center',
			flex: 1,
			dataIndex: 'purchase_emp'
		},{
			header: '确认人',
			align: 'center',
			flex: 1,
			dataIndex: 'confirm_emp'
		},{
			header: '确认日期',
			align: 'center',
			flex: 1,
			dataIndex: 'confirm_date'
		},{
			header: '供应商名称',
			align: 'center',
			flex: 1,
			dataIndex: 'supplier_name'
		},{
			header: '药盒颜色',
			align: 'center',
			flex: 1,
			dataIndex: 'cas_color'
		},{
			header: '羽根',
			align: 'center',
			flex: 1,
			dataIndex: 'vane'
		},{
			header: '药盒数量',
			align: 'center',
			flex: 1,
			dataIndex: 'cas_qty',
			hidden : true
		},{
			header: '备注',
			align: 'center',
			flex: 1,
			dataIndex: 'remark'
		},{
			header: '状态',
			align: 'center',
			flex: 1,
			dataIndex: 'confirm_flag',
			hidden : true
		}];
		this.callParent(arguments);
	}
})