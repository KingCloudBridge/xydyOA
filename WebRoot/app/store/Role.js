Ext.define('XYDYOA.store.Role', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Role',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'user/role/list.action',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});