Ext.define('XYDYOA.model.YhCassetteOrderSummaryToShipInfo', {
	extend : "Ext.data.Model",
	fields : [ 'req_id', 'order_no', 'order_date', 'plan_ship_date',
			'hosp_code', 'order_emp', 'hosp_code_ref', 'order_emp_ref', 'summ',
			'shipped', 'unshipped', 'unable', 'cas_code', 'cas_code_ref' ]
});