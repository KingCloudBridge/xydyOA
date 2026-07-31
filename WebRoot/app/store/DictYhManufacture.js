Ext.define('XYDYOA.store.DictYhManufacture', {
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhManufacture',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhmanufactureAction.action',
		method: 'POST',
		params: { start: 0, limit: XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array',root: 'result',totalProperty: 'totalProperty'}
	}
})