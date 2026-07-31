/**
 * 联系人和资质列表父panel
 * @author Pumbaa
 * @2015-6-30 10:22:27
 */
Ext.define('XYDYOA.view.dict.ContactsQulification', {
	extend : 'Ext.panel.Panel',
	alias : 'widget.contactsqulification',
	region : 'east',
	layout : 'border',
	width:'35%',
	frame : true,
	items : [{
				xtype : 'dictcustomercontactslist'
			},{
				xtype : 'dictagencyaddresslist'
			},{
				xtype : 'dictagencyqulificationlist'
			}],
	initComponent : function() {
		this.callParent(arguments);
	}
});
