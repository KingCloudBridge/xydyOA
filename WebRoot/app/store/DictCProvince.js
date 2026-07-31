Ext.define('XYDYOA.store.DictCProvince', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_province_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});