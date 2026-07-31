Ext.define('XYDYOA.view.cassette.YhCassetteVoucherDetailIn',{
	extend: 'Ext.grid.Panel',
	title: '<span class="commoncss">药盒详情</span>',
	alias: 'widget.yhcassettevoucherdetailin',
	region: 'center',
	columnLines: true,
	collapsible: true,
	layout: 'border',
	split: true,
	height: 250,
	frame: true,
	store: 'YhCassetteVoucherDetailIn',
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCassetteVoucherDetailIn',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: 'acctid',
			align: 'right',
			flex: 1,
			dataIndex: 'acct_id',
			hidden :true
		},{
			header: 'voucherid',
			align: 'right',
			flex: 1,
			dataIndex: 'voucher_id',
			hidden :true
		},{
			header: 'itemid',
			align: 'right',
			flex: 1,
			dataIndex: 'item_id',
			hidden :true
		},{
        	header : "CAS ID",
			dataIndex : 'cas_id',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "药盒数量",
			dataIndex : 'cas_qty',
			align : 'left',
			flex : 1,
			value : '1',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "商用名",
			dataIndex : 'drug_goodsname',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "通用名",
			dataIndex : 'drug_name',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "规格",
			dataIndex : 'drug_spec',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "厂家",
			dataIndex : 'manufacture',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "高低杯",
			dataIndex : 'cup',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "羽根",
			dataIndex : 'vane',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "杯号",
			dataIndex : 'slidingholder',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "下出口",
			dataIndex : 'tip',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "挡片",
			dataIndex : 'partition_plate',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "挡片高度",
			dataIndex : 'ppheight',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "十转电机",
			dataIndex : 'rpm',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "剪短",
			dataIndex : 'gue_flag',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
        	header : "备注",
			dataIndex : 'asm_remark',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		}];
		this.callParent(arguments);
	}
})