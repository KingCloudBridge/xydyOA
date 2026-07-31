Ext.define('XYDYOA.view.cassette.YhCasInventoryQueryAC',{
	extend: 'Ext.window.Window',
	alias: 'widget.yhcasinventoryqueryac',
	title : '<span class="commoncss">药盒库存明细查询</span>',
	layout : 'fit',
	width : 1000,
	height : 600,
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
				xtype : 'yhcasinventoryqueryform'
			},{
				xtype : 'yhcasinventoryquerydetail',
				height: 470
			}]
		}], this.buttons = [{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	
	}
})