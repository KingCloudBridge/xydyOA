Ext.define('XYDYOA.store.ProjectFilterData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Common',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_project_filter_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});
