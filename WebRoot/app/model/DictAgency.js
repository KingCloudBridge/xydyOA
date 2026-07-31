Ext.define('XYDYOA.model.DictAgency',
{
	extend : "Ext.data.Model",
	fields : [ 'agency_code', 'agency_name', 'agency_alias','agency_address',
	        'bill_name','bill_type','express_address','phone','relationship','agency_province', 'agency_city', 
			'agency_info', 'agency_zip_code', 'agency_url',
			'official_accounts', 'agency_type', 'py_code', 'status','bank','account','fax',
			'emp_code_ref', 'agency_province_ref', 'agency_city_ref','memo' ]
});