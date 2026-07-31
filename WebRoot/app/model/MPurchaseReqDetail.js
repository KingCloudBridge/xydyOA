Ext.define('XYDYOA.model.MPurchaseReqDetail', {
	extend : "Ext.data.Model",
	fields : [ 'req_id','req_no','s_id','kind','name', 'spec',
	           'amount','unit','agency_name', 'req_emp_name', 'req_time','is_save',
	           'dept_confirm_flag', 'dept_emp_name']
});