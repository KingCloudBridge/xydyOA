 Ext.define('XYDYOA.store.EmpAttendance', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Attendance',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'financial/getEmpAttendanceAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
