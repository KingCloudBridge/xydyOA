Ext.define('XYDYOA.store.YhpartlxinfoData', {
	extend : 'Ext.data.Store',
	model : 'XYDYOA.model.DictCCity',
	autoLoad : true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yhpartlxinfo_data.txt',
		method : 'POST',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});