Ext.define('XYDYOA.store.ApproveGetHisTask', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ApproveGetHisTask',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'jbpm/getRoleHisTasks.action',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});