Ext.define('XYDYOA.store.DictMemberDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictTeamMember',
    //autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getMemberDetailListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
