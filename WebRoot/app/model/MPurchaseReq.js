Ext.define('XYDYOA.model.MPurchaseReq', {
	extend : "Ext.data.Model",
	fields : [ 'req_id','req_no','req_emp', 'req_emp_name', 'req_time','is_save',
	           'dept_confirm_flag', 'dept_emp','dept_emp_name', 'dept_time',
	           'business_confirm_flag','business_emp','business_emp_name','business_time','memo']
});