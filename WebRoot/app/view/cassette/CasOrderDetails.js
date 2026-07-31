Ext.define('XYDYOA.view.cassette.CasOrderDetails',{
	extend: 'Ext.window.Window',
	alias: 'widget.casorderdetails',
	title : '<span class="commoncss">订单详情</span>',
	layout : 'fit',
	width : 1350,
	height : 433,
	closeAction : 'hide',
	maximized : true,
	resizable : true,
	shadow : true,
	modal : true,
//	maximizable : true,
	closable : true,
	reqId : '',
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'casorderinfo'
			},{
				xtype : 'casorderdrugs'
			}
			]
		}];
	this.buttons = [{
		text : '关闭',
		scope : this,
		handler : this.close
	},{
		text : '打印',
		action: 'print'
	}];
   		this.callParent(arguments);
	
	}
})