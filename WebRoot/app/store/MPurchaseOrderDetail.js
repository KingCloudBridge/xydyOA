Ext.define('XYDYOA.store.MPurchaseOrderDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MPurchaseOrderDetail',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getPurchaseOrderDetailByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});