Ext.define('XYDYOA.store.WorkLogsFee', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.WorkLogsFee',
    autoLoad: true,
    pageSize: XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'workLogs/feeList.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		extraParams: {empCode: Ext.util.Cookies.get('empSn')},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});