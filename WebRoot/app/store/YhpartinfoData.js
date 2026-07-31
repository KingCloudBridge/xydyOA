Ext.define('XYDYOA.store.YhpartinfoData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yhpartinfo_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});