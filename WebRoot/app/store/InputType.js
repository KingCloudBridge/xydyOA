Ext.define('XYDYOA.store.InputType', {
	extend : 'Ext.data.Store',
	model : 'XYDYOA.model.Public',
	data : [ {
		code:'textfield',
		name:'文本框'
	},{
		code:'datefield',
		name:'日期框'
	} ]
});
