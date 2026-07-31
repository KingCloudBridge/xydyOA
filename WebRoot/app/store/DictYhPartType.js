Ext.define('XYDYOA.store.DictYhPartType', {
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhPartType',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhparttypeAction.action',
		method: 'POST',
		params: {start: 0,limit: XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array',root: 'result',totalProperty: 'totalProperty'}
	}
})