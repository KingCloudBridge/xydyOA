Ext.define('XYDYOA.store.DictYhDruginfo',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhDruginfo',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhdruginfoAction.action',
		method: 'POST',
		params: {start: 0,limit:XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array', root: 'result', totalProperty: 'totalProperty'}
	}
})