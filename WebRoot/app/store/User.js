Ext.define('XYDYOA.store.User', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.User',
    autoLoad: true,
    pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'user/user/getPage.action',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});