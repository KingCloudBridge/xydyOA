Ext.define('XYDYOA.store.MInvoice', {
	extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MInvoice',
    proxy : {
		type : 'ajax',
		url : 'material/getInvoiceByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
