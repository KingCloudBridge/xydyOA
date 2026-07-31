Ext.define('XYDYOA.view.sysMgr.MessageEmployeeForm', {
	extend : 'Ext.window.Window',
	alias : 'widget.messageemployeeform',
	title : '人员集合',
	width : 550,
	height : 500,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	frame : false,
	autoScroll : true,
	initComponent : function() {
		this.items = [],
		this.buttons = [ {
			text : '确定',
			action : 'confirm'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ]
		this.callParent(arguments);
	}
});
