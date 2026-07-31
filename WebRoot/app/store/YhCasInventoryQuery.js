Ext.define('XYDYOA.store.YhCasInventoryQuery',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhCasInventoryQuery',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getYhCasInventoryQueryAction.action',
		method: 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
//	filters: [//jap
//	          {
//	              property: 'cassette_name',
//	              value   : '蓝色药盒'
//	          }
//	 ]
})