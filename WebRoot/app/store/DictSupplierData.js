Ext.define('XYDYOA.store.DictSupplierData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_supplier_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});