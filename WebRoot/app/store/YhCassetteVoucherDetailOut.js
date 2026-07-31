/**
 * YhCassetteVoucherOutStore
 * @author Bridge
 * @2016年1月5日10:08:49
 */
Ext.define('XYDYOA.store.YhCassetteVoucherDetailOut', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteVoucherDetailOut',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'cassette/getYhCassetteVoucherDetailListByVoucherIdAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});