Ext.define('XYDYOA.store.DictAgencyContact',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictAgencyContact',
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getAgencyContactByIDAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})