/**
 * ��ͬ������ݿ��model
 * 
 * @author Pumbaa
 * @2015-6-2 14:11:24
 */
Ext.define('XYDYOA.model.DictContractAttachment', {
	extend : "Ext.data.Model",
	fields : [ 'contract_code', 'item_id', 'contract_title', 'file_name',
			'file_type', 'file_size', 'file_content', 'create_time',
			'create_emp', 'create_emp_name' ]
});