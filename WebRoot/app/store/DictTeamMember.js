Ext.define('XYDYOA.store.DictTeamMember', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictTeamMember',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getCProjectTeamMemberAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
