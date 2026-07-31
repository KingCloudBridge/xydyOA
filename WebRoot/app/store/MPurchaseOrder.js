Ext.define('XYDYOA.store.MPurchaseOrder', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MPurchaseOrder',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getPurchaseOrderPage.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});