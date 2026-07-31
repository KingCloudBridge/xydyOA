Ext.define('XYDYOA.store.MInStockDevice', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MInStockDevice',
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'material/getInStockDeviceByCode.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});