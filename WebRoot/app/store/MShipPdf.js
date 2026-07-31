Ext.define('XYDYOA.store.MShipPdf', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MShipPdf',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getShipPdfByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});