Ext.define('XYDYOA.view.sysMgr.EmployeeForm' ,{
    extend: 'Ext.form.Panel',
    alias : 'widget.employeeform',
    id: 'xtEmployeeForm',
	bodyStyle: 'padding:0px',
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
					fieldLabel: '员工集合',
					labelWidth: 60,
					width: 200,
					defaults: { margin: '0 20px 0 0' },
					items: [
					    {boxLabel: '全选',id: 'xydy-03-08-allCheck'},
					    {boxLabel: '反选',id: 'xydy-03-08-allInvert'}
					]
				},{
					xtype: 'panel',
					id: 'employeePanel',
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
