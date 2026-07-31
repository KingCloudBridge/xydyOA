/**
 * 项目进度明细附件model
 * 
 * @author Pumbaa
 * @2015-6-17 17:28:22
 */
Ext.define('XYDYOA.model.ProjectRecordAttachment', {
	extend : "Ext.data.Model",
	fields : [ 'record_id', 'attach_id', 'attach_title', 'file_name',
			'file_type', 'file_content' ]
});