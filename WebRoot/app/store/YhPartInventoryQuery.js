Ext.define('XYDYOA.store.YhPartInventoryQuery',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartInventoryQuery',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getYhPartInventoryQueryAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})