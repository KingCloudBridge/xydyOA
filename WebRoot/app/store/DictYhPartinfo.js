Ext.define('XYDYOA.store.DictYhPartinfo',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhPartinfo',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhpartinfoAction.action',
		method: 'POST',
		params: {start: 0,limit: XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array',root: 'result',totalProperty: 'totalProperty'}
	}
})