Ext.define('XYDYOA.view.material.InStockDeviceWin', {
	extend : 'Ext.window.Window',
	alias : 'widget.instockdevicewin',
	layout : 'fit',
	width : 800,
	height : 400,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	items : [ {
		xtype : 'instockquestionlist'
	} ],
	initComponent : function() {
		this.callParent(arguments);
	}
});
