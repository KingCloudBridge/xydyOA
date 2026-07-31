Ext.define('XYDYOA.view.material.SaleOrderPanel', {
	extend : 'Ext.panel.Panel',
	alias : 'widget.saleorderpanel',
	region : 'center',
	layout : 'border',
	frame : true,
	items : [ {
		xtype : 'saleorderlist'
	}, {
		xtype : 'saleorderdetailtemplist'
	} ],
	initComponent : function() {
		this.callParent(arguments);
	}
});
