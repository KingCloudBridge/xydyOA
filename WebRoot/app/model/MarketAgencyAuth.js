/**
 * 代理商授权数据库表model
 * @author Bridge
 * 2015-6-5 
 */
Ext.define('XYDYOA.model.MarketAgencyAuth',
{
	extend : "Ext.data.Model",
	fields : [ 'agency_code', 'agency_name', 'prj_code', 'prj_name',
			'auth_type', 'auth_bdate', 'auth_edate', 'auth_content',
			'auth_desc', /*'auth_img',*/ 'sign_emp', 'sign_emp_name',
			'sign_date', 'delivery_info','request_emp_name','request_date']
});