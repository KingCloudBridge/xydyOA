/**
 * YhCassetteVoucherInStore
 * @author Bridge
 * 2015-12-23
 */
Ext.define('XYDYOA.store.YhCassetteVoucherIn', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteVoucherIn',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasVoucherInListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});