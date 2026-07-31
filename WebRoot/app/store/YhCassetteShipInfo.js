/**
 * 药盒发货单store
 * @author Pumbaa
 * @2015年12月23日11:23:41
 */
Ext.define('XYDYOA.store.YhCassetteShipInfo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteShipInfo',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getYhCassetteShipInfoPageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});