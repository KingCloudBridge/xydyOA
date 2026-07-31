/**
 * 项目进度明细model
 * 
 * @author Pumbaa
 * @2015-6-16 14:23:44
 */
Ext.define('XYDYOA.model.ProjectRecord', {
	extend : "Ext.data.Model",
	fields : [ 'record_id', 'prj_code', 'record_time', 'record_emp',
			'record_content', 'record_source', 'event_type', 'event_data',
			'event_time', 'event_desc', 'group_member_info', 'task_id',
			'status', 'last_message_time', 'message_frequency',
			'frequency_flag', 'message_status', 'prj_code_ref',
			'record_emp_ref', 'event_type_ref', 'task_id_ref' ]
});