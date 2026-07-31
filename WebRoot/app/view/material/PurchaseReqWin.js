Ext.define('XYDYOA.view.material.PurchaseReqWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.purchasereqwin',
	title : '<span class="commoncss">采购申请单据列表</span>',
	layout : 'vbox',
	width : 1200,
	height : 650,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function(){
		this.items = [{
					xtype : 'purchasereqlist'
			     },{
					xtype : 'purchasereqdetailtemplist'
			     }],
		this.buttons = [{
						text : '确定',
						action: 'save'
					},{
						text : '取消',
						scope : this,
						handler : this.close
					}];
	this.callParent(arguments);
	}
})