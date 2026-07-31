Ext.define('XYDYOA.model.MessageRecord', {
	extend : "Ext.data.Model",
	fields : [ 'message_id', 'message_type', 'message_content', 'send_emp',
			'receive_emp', 'occur_time', 'send_time', 'status', 'send_emp_ref' ]
});