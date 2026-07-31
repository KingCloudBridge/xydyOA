Ext.define('XYDYOA.store.ProjectData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_project_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});