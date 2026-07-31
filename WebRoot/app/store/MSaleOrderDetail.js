Ext.define('XYDYOA.store.MSaleOrderDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MSaleOrderDetail',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getSaleOrderDetailByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});