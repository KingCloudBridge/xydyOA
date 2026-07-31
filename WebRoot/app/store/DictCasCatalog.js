Ext.define('XYDYOA.store.DictCasCatalog', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictCasCatalog',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getCasCatalogAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});