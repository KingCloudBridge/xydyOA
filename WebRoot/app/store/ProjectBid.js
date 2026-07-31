Ext.define('XYDYOA.store.ProjectBid', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ProjectBid',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'market/getProjectBidPageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});