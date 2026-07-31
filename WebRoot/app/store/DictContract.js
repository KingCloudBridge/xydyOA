/**
 * 合同信息字典store
 * @author Pumbaa
 * 2015-5-18 15:09:30
 */
Ext.define('XYDYOA.store.DictContract', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictContract',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'zd/getContractAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});
