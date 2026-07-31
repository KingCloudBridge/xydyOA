Ext.define('XYDYOA.view.sysMgr.ModuleForm' ,{
    extend: 'Ext.form.Panel',
    alias : 'widget.moduleform',
    id: 'roleModuleForm',
	bodyStyle: 'padding:5px',
	frame : true,
	initComponent : function() {
		var me = this;
		me.items = [{
					xtype: 'hidden',
					name: 'roleId',
					allowBlank: false
				},{
					xtype: 'checkboxgroup',
					columns: 2,
					fieldLabel: '权限集合',
					labelWidth: 60,
					width: 200,
					defaults: { margin: '0 20px 0 0' },
					items: [
					    {boxLabel: '全选',id: 'xydy-07-03-allCheck'},
					    {boxLabel: '反选',id: 'xydy-07-03-allInvert'}
					]
				},{
					xtype: 'panel',
					id: 'modulePanel',
					colspan: 3,
					layout: {type: 'table', columns: 5, tableAttrs: {style: 'width: 100%'}},
					defaults: {
						xtype: 'checkboxfield',
						margin: '5px 20px'
					}
				}]
		me.callParent(arguments);
	}
});
