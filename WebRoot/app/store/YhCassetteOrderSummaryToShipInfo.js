/**
 * 将要发货订单信息列表store
 * @author Pumbaa
 * @2016-1-21 17:42:46
 */
Ext.define('XYDYOA.store.YhCassetteOrderSummaryToShipInfo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteOrderSummaryToShipInfo',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'cassette/getOrderSummaryToShipListAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});