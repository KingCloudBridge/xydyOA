/**
 * ������ݿ��store
 */
 Ext.define('XYDYOA.store.Attendance', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Attendance',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getAttAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
