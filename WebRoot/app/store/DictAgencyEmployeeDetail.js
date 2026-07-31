Ext.define('XYDYOA.store.DictAgencyEmployeeDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictAgencyEmployeeDetail',
    //autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getDictAgencyEmployeeDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
