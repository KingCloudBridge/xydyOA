Ext.define('XYDYOA.store.DictCasCode', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictCasCode',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getCassetteAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
