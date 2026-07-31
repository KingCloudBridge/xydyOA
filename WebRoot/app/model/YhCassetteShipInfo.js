Ext.define('XYDYOA.model.YhCassetteShipInfo', {
	extend : "Ext.data.Model",
	fields : [ 'ship_id', 'ship_no', 'hosp_code', 'ship_date', 'ship_emp',
			'order_no', 'order_date', 'confirm_flag', 'confirm_emp',
			'confirm_date', 'track_no', 'remark', 'machine_type',
			'machine_qty', 'hosp_code_ref', 'ship_emp_ref', 'confirm_emp_ref',
			'order_type', 'whether_oem','whether_pay' ]
});