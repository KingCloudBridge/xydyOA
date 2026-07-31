Ext.define('XYDYOA.store.MessageRecord',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.MessageRecord',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'message/getMessageRecordPageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		extraParams : {empcode : Ext.util.Cookies.get('empSn')},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});