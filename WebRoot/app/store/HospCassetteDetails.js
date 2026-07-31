Ext.define('XYDYOA.store.HospCassetteDetails', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.HospCassetteDetails',
//    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'cassette/getHospCassetteDetailsAction.action',
		method : 'GET',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});