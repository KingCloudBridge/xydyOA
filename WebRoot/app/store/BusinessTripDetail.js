Ext.define('XYDYOA.store.BusinessTripDetail',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.BusinessTripDetail',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type : 'ajax',
		url : 'financial/getBusinessTripDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})