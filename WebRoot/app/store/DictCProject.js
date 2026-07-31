Ext.define('XYDYOA.store.DictCProject', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictCProject',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getCProjectAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
