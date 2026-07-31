Ext.define('XYDYOA.store.DictAgencyEmployee', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictAgencyEmployee',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getDictAgencyEmployeeAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
