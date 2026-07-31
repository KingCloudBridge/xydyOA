Ext.define('XYDYOA.store.EmployeeData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Common',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_emp_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});