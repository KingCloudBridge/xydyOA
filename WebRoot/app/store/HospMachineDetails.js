Ext.define('XYDYOA.store.HospMachineDetails', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.HospMachineDetails',
    autoLoad: false,
	proxy : {
		type : 'ajax',
		url : 'cassette/getHospMachineDetailsAction.action',
		method : 'GET',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});