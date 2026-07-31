Ext.define('XYDYOA.store.YhPartVoucherDetailOut',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartVoucherDetailIn',
//	autoLoad: true,
//	groupField: 'part_name',
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/queryyhpartvoucherdetailinAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})