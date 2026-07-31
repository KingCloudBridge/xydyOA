Ext.define('XYDYOA.view.cassette.HospCasDetails',{
	extend: 'Ext.window.Window',
	alias: 'widget.hospcasdetails',
	title : '<span class="commoncss">医院药盒详情</span>',
	layout : 'fit',
	width : 1200,
	height : 500,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	reqId : '',
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'hospmachinedetailsform'
			},{
				xtype : 'hospcassettedetails'
			},{
				xtype : 'hospsendcassettelist'
			}]
		}],
	 this.buttons = [{
		text : '关闭',
		scope : this,
		handler : this.close
	}];
	this.callParent(arguments);
	}
})