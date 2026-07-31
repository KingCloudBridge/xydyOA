/**
 * 项目进度明细附件store
 * @author Pumbaa
 * @2015-6-17 17:28:22
 */
Ext.define('XYDYOA.store.ProjectRecordAttachment', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ProjectRecordAttachment',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'market/getProjectRecordAttachmentListAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result'}
	} 
});