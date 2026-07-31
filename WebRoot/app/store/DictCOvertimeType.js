Ext.define('XYDYOA.store.DictCOvertimeType', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_overtime_type_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	}
});