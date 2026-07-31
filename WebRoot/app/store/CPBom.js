Ext.define('XYDYOA.store.CPBom', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPBom',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'product/getCPBomListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});