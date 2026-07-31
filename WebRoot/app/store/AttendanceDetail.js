/**
 * ������ݿ��store
 */
 Ext.define('XYDYOA.store.AttendanceDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.AttendanceDetail',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
