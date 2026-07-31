Ext.define('XYDYOA.store.YhHospital',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.Public',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/queryYhHospitalAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});