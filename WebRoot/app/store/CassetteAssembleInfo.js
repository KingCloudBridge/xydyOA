Ext.define('XYDYOA.store.CassetteAssembleInfo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CassetteAssembleInfo',
    autoLoad: true,
    pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCassetteAssembleInfoAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});