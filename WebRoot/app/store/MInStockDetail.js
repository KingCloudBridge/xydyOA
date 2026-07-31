Ext.define('XYDYOA.store.MInStockDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MInStockDetail',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getInStockDetailByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});