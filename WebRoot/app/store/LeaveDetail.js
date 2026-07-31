Ext.define('XYDYOA.store.LeaveDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.LeaveDetail',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getLeaveDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
