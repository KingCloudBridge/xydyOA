Ext.define('XYDYOA.store.MStock', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MStock',
    autoLoad: true,
    groupField: 'kind',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getStockPage.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});