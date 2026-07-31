Ext.define('XYDYOA.store.ContractData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_contract_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});