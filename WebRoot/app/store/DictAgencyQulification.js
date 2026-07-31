Ext.define('XYDYOA.store.DictAgencyQulification',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictAgencyQulification',
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getAgencyQulificationAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})