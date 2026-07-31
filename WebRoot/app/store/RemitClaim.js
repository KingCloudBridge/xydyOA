Ext.define('XYDYOA.store.RemitClaim', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.RemitClaim',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getRemitClaimAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
