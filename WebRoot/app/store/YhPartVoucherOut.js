Ext.define('XYDYOA.store.YhPartVoucherOut',{
	extend: 'Ext.data.Store',
	model: 'XYDYOA.model.YhPartVoucherOut',
	autoLoad: true,
	pageSize: XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'cassette/getyhpartvoucheroutAction.action',
		method: 'POST',
		params: {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader: {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
})