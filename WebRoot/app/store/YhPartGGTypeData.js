Ext.define('XYDYOA.store.YhPartGGTypeData', {
	extend : 'Ext.data.Store',
	model : 'XYDYOA.model.DictCCity',
	autoLoad : true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_partggtype_data.txt',
		method : 'POST',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});