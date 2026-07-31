Ext.define('XYDYOA.store.BuyersData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_buyers_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});