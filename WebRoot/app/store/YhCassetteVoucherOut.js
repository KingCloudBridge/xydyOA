/**
 * YhCassetteVoucherOutStore
 * @author Bridge
 * 2015-12-23
 */
Ext.define('XYDYOA.store.YhCassetteVoucherOut', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteVoucherOut',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasVoucherOutListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
//	filters: [//jap
//	          {
//	              property: 'cassette_name',
//	              value   : '蓝色药盒'
//	          }
//	 ]
});