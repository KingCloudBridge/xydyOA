Ext.define('XYDYOA.store.MShipReq', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MShipReq',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getShipReqPage.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});