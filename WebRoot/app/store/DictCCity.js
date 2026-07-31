Ext.define('XYDYOA.store.DictCCity', {
	extend : 'Ext.data.Store',
	model : 'XYDYOA.model.DictCCity',
	autoLoad : true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_city_data.txt',
		method : 'POST',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});