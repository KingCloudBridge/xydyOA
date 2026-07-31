/**
 * 合同数据库表model
 * 
 * @author Pumbaa
 * @2015-5-18 14:29:45
 */
Ext.define('XYDYOA.model.DictContract', {
	extend : "Ext.data.Model",
	fields : [ 'contract_code', 'contract_type', 'contract_content',
			'sign_emp', 'sign_emp_name', 'sign_date', 'contract_custom',
			'contract_custom_name', 'contract_pay', 'contract_pay_name',
			'contract_amt', 'create_date', 'contact_code1', 'contact_name1',
			'contact_code2', 'contact_name2', 'memo' ]
});