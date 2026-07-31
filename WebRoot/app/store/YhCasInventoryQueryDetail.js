Ext.define('XYDYOA.store.YhCasInventoryQueryDetail',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhCasInventoryQueryDetail',
//	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getYhCasInventoryQueryDetailAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})