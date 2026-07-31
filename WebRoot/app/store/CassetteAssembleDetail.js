Ext.define('XYDYOA.store.CassetteAssembleDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CassetteAssembleDetail',
    autoLoad: false,
    pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCassetteAssembleDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});