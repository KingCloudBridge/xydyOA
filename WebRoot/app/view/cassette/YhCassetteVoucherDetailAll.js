Ext.define('XYDYOA.view.cassette.YhCassetteVoucherDetailAll',{
	extend: 'Ext.grid.Panel',
	title: '<span class="commoncss">药盒详情</span>',
	alias: 'widget.yhcassettevoucherdetailall',
	region: 'south',
	columnLines: true,
	collapsible: true,
	layout: 'border',
	split: true,
	height: 200,
	width: '100%',
	frame: true,
	store: 'YhCassetteVoucherDetailAll',
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCassetteVoucherDetailAll',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '药盒id',
			align: 'right',
			flex: 1,
			dataIndex: 'cas_id'
		},{
			header: '药盒code',
			align: 'right',
			flex: 1,
			dataIndex: 'cas_code',
			hidden : true
		},{
			header: '药盒颜色',
			align: 'center',
			flex: 1,
			dataIndex: 'cassette_color'
		},{
			header: '羽根',
			align: 'center',
			flex: 1,
			dataIndex: 'vane'
		},{
			header: '药品code',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_code',
			hidden : true
		},{
			header: '药品',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_name'
		},{
			header: '厂家',
			align: 'center',
			flex: 1,
			dataIndex: 'manufacture_name'
		},{
			header: '数量',
			align: 'center',
			flex: 1,
			dataIndex: 'cas_qty'
		},{
			header: '医院',
			align: 'center',
			flex: 1,
			dataIndex: 'agency_name'
		},{
			header: '备注',
			align: 'center',
			flex: 1,
			dataIndex: 'remark'
		}];
		this.callParent(arguments);
	}
})