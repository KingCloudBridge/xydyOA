Ext.define('XYDYOA.store.DictWorkDay',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictWorkDay',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/getDictworkDayByIDAction.action',
//		url : 'zd/getCProjectAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});