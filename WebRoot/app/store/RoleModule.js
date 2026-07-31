Ext.define('XYDYOA.store.RoleModule', {
    extend: 'Ext.data.TreeStore',
    model: 'XYDYOA.model.RoleModule',
	proxy: {
		type: 'ajax',
		extraParams: {subSysId: Ext.util.Cookies.get('subSysId')},
		url: 'user/module/list'
	} 
});
