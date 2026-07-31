Ext.define('XYDYOA.view.part.YhPartInventoryQueryAC',{
	extend: 'Ext.window.Window',
	alias: 'widget.yhpartinventoryqueryac',
	title : '<span class="commoncss">零件库存明细查询</span>',
	layout : 'fit',
	width : 800,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	reqId : '',
//	frame: true,
	initComponent : function(){
		this.items = [{
//			xtype : 'form',
//			fieldDefaults : {
//				labelSeparator : ':',
//				lableWidth : 80,
//				msgTarget : 'side',
//				width : 300
//			},
//			bodyPadding : 5,
//			frame : true,
			items : [{
				xtype : 'yhpartinventoryqueryform'
			},{
				xtype : 'yhpartinventoryquerydetail',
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