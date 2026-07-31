Ext.define('XYDYOA.view.material.ShipReqWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.shipreqwin',
	title : '<span class="commoncss">发货申请临时单据</span>',
	layout : 'vbox',
	width : 1150,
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
						xtype : 'shipreqlist'
			        },{
						xtype : 'shipreqdetailtemplist'
			        }]
	this.callParent(arguments);
	}
})