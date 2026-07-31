Ext.define('XYDYOA.view.material.SaleOrderWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.saleorderwin',
	title : '<span class="commoncss">销售订单列表</span>',
	layout : 'vbox',
	width : 1200,
	height : 550,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function(){
	this.items = [{
					xtype : 'saleorderlist'
			     },{
					xtype : 'saleorderdetailtemplist'
			     }]
	this.callParent(arguments);
	}
})