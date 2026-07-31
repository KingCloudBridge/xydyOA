/**
 * 代理协议数据库表store
 * @author Pumbaa
 * 2015-5-18 15:01:18
 */
Ext.define('XYDYOA.store.DictAgreement', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictAgreement',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getAgreementAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});