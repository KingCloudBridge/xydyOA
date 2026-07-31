Ext.define('XYDYOA.view.part.EditUpdateYhPartVoucherIn',{
	extend: 'Ext.window.Window',
	alias: 'widget.editupdateyhpartvoucherin',
	title : '<span class="commoncss">修改入库单</span>',
	layout : 'fit',
	width : 572,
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
				xtype : 'updateyhpartvoucherinform'
			},{
				xtype : 'yhpartvoucherdetailin',
				height: 438,
				plugins : [
					Ext.create('Ext.grid.plugin.CellEditing',{  	//单元格编辑
					clicksToEdit : 2, //设置单击单元格编辑  
					autoCancel : false
				})]
			}]
		}], this.buttons = [{
			xtype: 'displayfield',
			value: '修改“入库日期、类型、备注”后请点保存'
		},{
			text : '保存',
			action : 'save'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	
	}
})