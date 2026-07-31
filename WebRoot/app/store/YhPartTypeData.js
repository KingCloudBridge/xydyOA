Ext.define('XYDYOA.store.YhPartTypeData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yhparttype_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});