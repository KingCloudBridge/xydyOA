Ext.define('XYDYOA.store.WorkLogs', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.WorkLogs',
    autoLoad: true,
    pageSize: XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'workLogs/list.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		extraParams: {empCode: Ext.util.Cookies.get('empSn')},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});