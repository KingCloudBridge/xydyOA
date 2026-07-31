/**
 * YhCassetteVoucherInStore
 * @author Bridge
 * 2015-12-23
 */
Ext.define('XYDYOA.store.YhCassetteVoucherDetailIn', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteVoucherDetailIn',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasVoucherIDetailnAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});