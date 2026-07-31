/**
 * 药盒订单详情
 */
Ext.define('XYDYOA.view.cassette.CassetteAssembleDetail' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.cassetteassembledetail',
	region : 'south',
	columnLines : true,
	height:250,
	frame : true,
	store : 'CassetteAssembleDetail',
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CassetteAssembleDetail', 
			displayInfo: true 
			}],	
		selModel: {selType:'checkboxmodel' }, 	
    initComponent: function() {
        this.columns = [
//                        {
//			header : "序号",
//			dataIndex : 'item_id',
//			align : 'left',
//			flex : 1
//        },
        {
        	header : "CAS ID",
			dataIndex : 'cas_id',
			align : 'left',
			flex : 1
		},{
        	header : "药盒数量",
			dataIndex : 'cas_qty',
			align : 'left',
			flex : 0.7,
			value : '1'
		},{
        	header : "商用名",
			dataIndex : 'drug_goodsname',
			align : 'left',
			flex : 1.5
		},{
        	header : "通用名",
			dataIndex : 'drug_name',
			align : 'left',
			flex : 1
		},{
        	header : "规格",
			dataIndex : 'drug_spec',
			align : 'left',
			flex : 1
		},{
        	header : "厂家",
			dataIndex : 'manufacture',
			align : 'left',
			flex : 1.5
		},{
        	header : "高低杯",
			dataIndex : 'cup',
			align : 'left',
			flex : 0.7
		},{
        	header : "羽根",
			dataIndex : 'vane',
			align : 'left',
			flex : 0.7
		},{
        	header : "杯号",
			dataIndex : 'slidingholder',
			align : 'left',
			flex : 0.7
		},{
        	header : "下出口",
			dataIndex : 'tip',
			align : 'left',
			flex : 0.7
		},{
        	header : "挡片",
			dataIndex : 'partition_plate',
			align : 'left',
			flex : 0.7
		},{
        	header : "挡片高度",
			dataIndex : 'ppheight',
			align : 'left',
			flex : 0.7
		},{
        	header : "十转电机",
			dataIndex : 'rpm',
			align : 'left',
			flex : 0.7
		},{
        	header : "剪短",
			dataIndex : 'gue_flag',
			align : 'left',
			flex : 0.7
		},{
        	header : "备注",
			dataIndex : 'asm_remark',
			align : 'left',
			flex : 1
		}];
        this.callParent(arguments);
    }
});
