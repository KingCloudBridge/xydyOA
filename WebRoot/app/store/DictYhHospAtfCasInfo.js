Ext.define('XYDYOA.store.DictYhHospAtfCasInfo',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhHospAtfCasInfo',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhhospatfcasinfoAction.action',
		method: 'POST',
		params: {start: 0,limit:XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array', root: 'result', totalProperty: 'totalProperty'}
	}
})