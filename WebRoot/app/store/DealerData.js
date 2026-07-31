Ext.define('XYDYOA.store.DealerData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_agencyauth_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});