Ext.define('XYDYOA.view.material.EditInStockQuestion', {
	extend : 'Ext.window.Window',
	alias : 'widget.editinstockquestion',
	title : '<span class="commoncss">添加入库单问题记录</span>',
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
						xtype : 'numberfield',
						name : 'actual_amount',
						fieldLabel : '实际到货数量'
					},{
						xtype : 'numberfield',
						name : 'order_amount',
						fieldLabel : '订购数量'
					},{
						xtype : 'numberfield',
						name : 'diffent_data',
						fieldLabel : '差异数'
					},{
						xtype : 'textfield',
						name : 'stock_admin_name',
						fieldLabel : '库管'
					},{
						xtype : 'textarea',
						grow: true,
						name : 'memo',
						fieldLabel : '备注'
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