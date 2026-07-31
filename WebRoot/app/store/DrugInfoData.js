Ext.define('XYDYOA.store.DrugInfoData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_druginfo_all_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});