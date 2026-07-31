Ext.define('XYDYOA.store.DictCLeaveType', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_leave_type_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	}
});