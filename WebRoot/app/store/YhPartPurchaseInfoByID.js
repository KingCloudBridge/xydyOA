Ext.define('XYDYOA.store.YhPartPurchaseInfoByID',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartPurchaseInfoByID',
	autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/queryYhPartPurchaseInfoByIDAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})