Ext.define('XYDYOA.store.DictYhDruginfoAll',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictYhDruginfo',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getYhDrugInfoAllAction.action',
		method: 'POST',
		params: {start: 0,limit:XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array', root: 'result', totalProperty: 'totalProperty'}
	}
})