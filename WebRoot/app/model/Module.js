Ext.define('XYDYOA.model.Module', {
    extend: 'Ext.data.Model',
    fields: [
		    {name: 'subSysId', mapping: 'subsys_id'},
		    {name: 'moduleId', mapping: 'module_id'},
		    {name: 'moduleName', mapping: 'module_desc'},
		    {name: 'icon', mapping: 'module_icon'},
		    {name: 'moduleIcon', mapping: 'module_icon'},
		    {name: 'parent', mapping: 'parent_id'},
		    {name: 'isLeaf', mapping: 'leaf'}
		]
});
