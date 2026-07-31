Ext.define('XYDYOA.view.material.PurchaseOrderWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.purchaseorderwin',
	title : '<span class="commoncss">采购订单列表</span>',
	layout : 'vbox',
	width : 800,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	pId : '',
	initComponent : function(){
		this.items = [{
						xtype : 'purchaseorderlist'
			        },{
						xtype : 'purchaseorderdetaillist'
			        }],
	 this.buttons = [{
						text : '关闭',
						scope : this,
						handler : this.close
					}];
	this.callParent(arguments);
	}
})