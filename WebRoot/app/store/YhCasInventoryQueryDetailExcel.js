Ext.define('XYDYOA.store.YhCasInventoryQueryDetailExcel',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhCasInventoryQueryDetail',
//	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getYhCasInventoryQueryDetailExcelAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})