Ext.define('XYDYOA.view.part.YhPartInventoryQueryDetail',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhpartinventoryquerydetail',
	region: 'center',
	columnLines: true,
	frame: true,
	store: 'YhPartInventoryQueryDetail',
	selModel: {selType:'checkboxmodel'},
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhPartInventoryQueryDetail',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '日期',
			align: 'right',
			flex: 1.5,
			dataIndex: 'confim_date',
			renderer : function(value) {
						if (value != null){
						 return Ext.Date.format(new Date(value),"Y-m-d");
						} else {
							return '';
						}
					}
		},{
			header: '摘要',
			align: 'left',
			flex: 2,
			dataIndex: 'acct_desc'
		},{
			header: '业务类型',
			align: 'center',
			flex: 2,
			dataIndex: 'name',
			renderer : function(value, cellmeta, record, rowIndex, columnIndex, store) {
				switch (record.data.part_flag){
				case 1:
					return "<span style='color:blue;font-weight:bold'>"+value+"</span>";
				case 2:
					return "<span style='color:red;font-weight:bold'>"+value+"</span>";
				default:
					return value;
					}
				}
		},{
			header: '数量',
			align: 'right',
			flex: 1,
			dataIndex: 'acct_qty'
		},{
			header: '单位',
			align: 'left',
			flex: 1,
			dataIndex: 'part_unit'
		},{
			header: '原始单据号',
			align: 'right',
			flex: 2,
			dataIndex: 'part_voucher_no'
		}];
		this.callParent(arguments);
	}
})