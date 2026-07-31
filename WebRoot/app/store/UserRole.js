Ext.define('XYDYOA.store.UserRole', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.UserRole',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'user/user/byRoleId.action',
		method : 'POST',
		reader : {type : 'array',root : 'result'}
	} 
});