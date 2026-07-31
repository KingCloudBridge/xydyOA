Ext.define('XYDYOA.store.YhPartInventoryQueryVoucherDetail',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartVoucherDetailIn',
//	groupField: 'part_name',
//	autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/queryYhPartInventoryQueryVoucherDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})