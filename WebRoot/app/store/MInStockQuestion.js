Ext.define('XYDYOA.store.MInStockQuestion', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MInStockQuestion',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getInStockQuestionByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});