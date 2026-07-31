Ext.define('XYDYOA.view.part.EditUpdateYhPartVoucherOut',{
	extend: 'Ext.window.Window',
	alias: 'widget.editupdateyhpartvoucherout',
	title : '<span class="commoncss">修改出库单</span>',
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
			items : [{
				xtype : 'updateyhpartvoucheroutform'
			},{
				xtype : 'yhpartvoucherdetailout',
				height: 438,
				plugins : [
					Ext.create('Ext.grid.plugin.CellEditing',{  	//单元格编辑
					clicksToEdit : 2, //设置单击单元格编辑  
					autoCancel : false
				})]
			}]
		}], this.buttons = [{
			xtype: 'displayfield',
			value: '修改“出库日期、类型、备注”后请点保存'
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