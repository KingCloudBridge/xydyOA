Ext.define('XYDYOA.store.DeptEmployee', {
    extend: 'Ext.data.TreeStore',
    model: 'XYDYOA.model.DeptEmployee',
	proxy: {
		type: 'ajax',
		url: 'market/getDeptEmployeeListAction'
	} 
});
