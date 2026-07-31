Ext.define('XYDYOA.store.YhPartInventoryQueryDetail',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartInventoryQueryDetail',
//	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getYhPartInventoryQueryDetailAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})