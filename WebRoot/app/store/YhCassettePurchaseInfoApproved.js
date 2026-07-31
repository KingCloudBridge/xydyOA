/**
 * YhCassettePurchaseInfoApproved
 * @author Bridge
 * 2015-12-23
 */
Ext.define('XYDYOA.store.YhCassettePurchaseInfoApproved', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassettePurchaseInfoApproved',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasPurchaseInfoApprovedAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});