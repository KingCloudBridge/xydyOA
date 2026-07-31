Ext.define('XYDYOA.store.DeptData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_dept_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});