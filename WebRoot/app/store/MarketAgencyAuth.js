/**
 * 代理商授权数据库表store
 * @author Bridge
 * 2015-6-5 
 */
Ext.define('XYDYOA.store.MarketAgencyAuth', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.MarketAgencyAuth',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'market/getAgencyAuthAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});