Ext.define('XYDYOA.store.DictSubDept',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.DictSubDept',
	autoLoad: true,
	proxy: {
		type: 'ajax',
		url: 'dictData/dict_sub_dept_data.txt',
		method: 'POST',
		reader: {
			type: 'json',
			root: 'result'
		}
	}
})