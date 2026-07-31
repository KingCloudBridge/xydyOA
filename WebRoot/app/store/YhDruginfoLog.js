Ext.define('XYDYOA.store.YhDruginfoLog',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhDruginfoLog',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'medicine/getyhdruginfologAction.action',
		method: 'POST',
		params: {start: 0,limit:XYDYOA.tinyCfg.pageSize},
		reader: {type: 'array', root: 'result', totalProperty: 'totalProperty'}
	}
})