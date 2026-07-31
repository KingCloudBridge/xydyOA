Ext.define('XYDYOA.model.MPurchaseOrder', {
	extend : "Ext.data.Model",
	fields : [ 'order_id','order_no','is_inland','agency_code','agency_name','order_emp','order_emp_name',
	           'order_time','finish_flag','req_id','file_name','memo']
});