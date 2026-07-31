Ext.define('XYDYOA.store.DictProject', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictProject',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getProjectAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
