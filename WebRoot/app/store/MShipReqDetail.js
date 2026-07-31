Ext.define('XYDYOA.store.MShipReqDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MShipReqDetail',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getShipReqDetailByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});