Ext.define('XYDYOA.store.DictManagerAuthority', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictManagerAuthority',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getDictManagerAuthorityListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
