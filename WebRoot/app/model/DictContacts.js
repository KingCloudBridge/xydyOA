/**
 * ��ϵ����ݿ��model
 * 
 * @author Pumbaa
 * @2015-5-18 14:38:14
 */
Ext.define('XYDYOA.model.DictContacts', {
	extend : "Ext.data.Model",
	fields : [ 'cont_code', 'cont_name', 'cont_level', 'cont_gender', 'cont_company',
			'cont_postion', 'cont_phone', 'cont_email', 'cont_address',
			'cont_others', 'py_code', 'status' ,'agencyidref','agencyref']
});