Ext.define('XYDYOA.store.DictAgency',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictAgency',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getAgencyAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		extraParams : {codes : Ext.util.Cookies.get('empSn')},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});