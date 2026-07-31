/**
 * 可出库订单store
 * @author Bridge
 * @2016年1月18日11:23:41
 */
Ext.define('XYDYOA.store.YhCassetteShipOrder', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteShipOrder',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getYhCassetteShipOrderListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});