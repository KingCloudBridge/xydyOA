Ext.define('XYDYOA.store.DictEmployee', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictEmployee',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getEmployeeAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
