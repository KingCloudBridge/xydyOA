Ext.define('XYDYOA.store.YhPartVoucherIn',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartVoucherIn',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getyhpartvoucherinAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})