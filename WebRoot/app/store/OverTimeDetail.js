Ext.define('XYDYOA.store.OverTimeDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.OverTimeDetail',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getOverTimeDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
