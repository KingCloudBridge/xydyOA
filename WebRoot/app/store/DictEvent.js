Ext.define('XYDYOA.store.DictEvent',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictEvent',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getEventTypeAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});