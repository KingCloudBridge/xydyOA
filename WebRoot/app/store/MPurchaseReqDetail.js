Ext.define('XYDYOA.store.MPurchaseReqDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MPurchaseReqDetail',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getPurchaseReqDetailByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});