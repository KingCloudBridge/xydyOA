/*
 * Aaron 2016-01-26
 */
Ext.define('XYDYOA.store.YhPartGGType',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.Public',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/queryYhPartGGTypeAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})