Ext.define('XYDYOA.model.DictYhHospAtfCasInfo', {
	extend: "Ext.data.Model",
	fields: ['hosp_code','hosp_name','cas_code','cas_name','machine_type','machine_qty'
			,'machine_desc','machine_cas_qty','send_cas_qty'
			,'return_cas_qty','real_cas_qty','pay_cas_qty','his_real_cas_qty','his_pay_cas_qty'
			,'prop_type','agency_code','first_ship_date'
			,'last_ship_date']
})