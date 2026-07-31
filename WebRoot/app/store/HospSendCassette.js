Ext.define('XYDYOA.store.HospSendCassette', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.HospSendCassette',
    autoLoad: false,
	proxy : {
		type : 'ajax',
		url : 'cassette/getSendCasListAction.action',
		method : 'GET',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});