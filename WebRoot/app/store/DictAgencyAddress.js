Ext.define('XYDYOA.store.DictAgencyAddress',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictAgencyAddress',
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getAgencyAddressList.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})