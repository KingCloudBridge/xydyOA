/**
 * 代理协议数据库表model
 * 
 * @author Pumbaa
 * @2015-5-18 14:39:35
 */
Ext.define('XYDYOA.model.DictAgreement', {
	extend : "Ext.data.Model",
	fields : [ 'agree_code', 'agree_title', 'agree_content', 'agree_img',
			'agree_agency', 'sign_emp', 'sign_date', 'begin_date', 'end_date',
			'grant_type', 'prj_code', 'contact_code1', 'contact_code2', 'memo',
			'agree_agency_name', 'sign_emp_name', 'prj_code_name',
			'contact_code1_name', 'contact_code2_name' ]
});