Ext.define('XYDYOA.store.CassetteOrderDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CassetteOrderDetail',
    pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCassetteOrderDetailListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});