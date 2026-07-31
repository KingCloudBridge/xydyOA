/**
 * YhCassetteVoucherOutOrderNoStore
 * @author Bridge
 * 2016-10-20
 */
Ext.define('XYDYOA.store.YhCassetteVoucherOutOrderNo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteVoucherOutOrderNo',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasVoucherOutOrderNoAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});