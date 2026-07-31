Ext.define('XYDYOA.view.material.EditInStockDevice', {
	extend : 'Ext.window.Window',
	alias : 'widget.editinstockdevice',
	title : '<span class="commoncss">添加设备记录</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype : 'textfield',
						name : 'serial_number',
						fieldLabel : '序列号'
					},{
						xtype : 'hiddenfield',
						name : 'in_id'
					},{
						xtype : 'hiddenfield',
						name : 's_id'
					}]
		} ], this.buttons = [ {
			text : '保存',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});