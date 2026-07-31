Ext.define('XYDYOA.store.GetTask', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.GetTask',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'jbpm/getRoleTasks.action',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});
