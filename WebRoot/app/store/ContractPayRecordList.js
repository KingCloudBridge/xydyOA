/**
 * @author Bridge
 * @2015-11-11 9:37:38
 */
Ext.define('XYDYOA.store.ContractPayRecordList', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ContractPayRecordList',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'jbpm/getContractPayRecordListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});