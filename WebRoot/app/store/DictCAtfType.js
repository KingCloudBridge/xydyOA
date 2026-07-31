Ext.define('XYDYOA.store.DictCAtfType', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_atftype_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});