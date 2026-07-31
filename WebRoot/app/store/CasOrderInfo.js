Ext.define('XYDYOA.store.CasOrderInfo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CasOrderInfo',
    autoLoad: true,
    pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasOrderInfoListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
//	filters: [//jap
//          {
//              property: 'cas_code',
//              value   : 'L'
//          }
//    ]
});