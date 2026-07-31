Ext.define('XYDYOA.store.AgencyData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_agency_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});