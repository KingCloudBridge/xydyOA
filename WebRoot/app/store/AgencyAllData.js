Ext.define('XYDYOA.store.AgencyAllData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_agencyauth_all_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});