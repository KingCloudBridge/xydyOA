/**
 * 合同数据库表store
 * @author Pumbaa
 * 2015-5-18 15:09:30
 */
Ext.define('XYDYOA.store.DictContractAttachment', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictContractAttachment',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'zd/getContractAttachmentAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result'}
	} 
});
