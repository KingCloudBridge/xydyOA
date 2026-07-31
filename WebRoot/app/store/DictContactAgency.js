/**
 * ��ϵ����ݿ��store
 * @author Pumbaa
 * 2015-5-18 15:11:48
 */
Ext.define('XYDYOA.store.DictContactAgency', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictContacts',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type: 'ajax',
		url: 'zd/getAgencyContactByIDAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});