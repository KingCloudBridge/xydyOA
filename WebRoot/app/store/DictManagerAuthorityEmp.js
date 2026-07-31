Ext.define('XYDYOA.store.DictManagerAuthorityEmp', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictManagerAuthorityEmp',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getDictManagerAuthorityEmpListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
