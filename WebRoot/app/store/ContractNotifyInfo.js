/**
 * @author Bridge
 * @2015-11-2 9:37:38
 */
Ext.define('XYDYOA.store.ContractNotifyInfo', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ContractNotifyInfo',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'jbpm/getContractNotifyInfoListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});