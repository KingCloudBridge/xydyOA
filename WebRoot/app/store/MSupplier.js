Ext.define('XYDYOA.store.MSupplier', {
	extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MSupplier',
    autoLoad: true,
    groupField: 'kind',
    proxy : {
		type : 'ajax',
		url : 'zd/getSupplierInfo.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
