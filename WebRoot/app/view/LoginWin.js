Ext.define("XYDYOA.view.LoginWin", {
	extend : "Ext.window.Window",
	alias: 'widget.loginwin',
	title : 'OA系统登录',
	width : 280,
	//modal : true,
	border : false,
	draggable : false,
	closable : false,
	resizable : false,
	closeAction : 'hide',
	hideMode : 'offsets',
	requires: ['XYDYOA.view.LoginForm'],
	initComponent : function() {
		this.buttons = [{
					text: '登录',
					iconAlign : 'left',
		            scale : 'small',
		            iconCls:'accept',
		            pressed : true,
		            arrowAlign : 'right',
				    action: 'winlogin'
				 },{text: '重置',
				    iconAlign : 'left',
				    scale : 'small',
				    pressed : true,
				    arrowAlign : 'right',
				    iconCls:'system_back',
				    action: 'winreset'
				 }];
    	this.items = [
    	    {
    	    	xtype: 'loginform'
    	    }
    	];
		this.callParent(arguments);
	}
});