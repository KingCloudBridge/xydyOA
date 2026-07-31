Ext.define('XYDYOA.store.MPurchaseReq', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MPurchaseReq',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getPurchaseReqPage.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});