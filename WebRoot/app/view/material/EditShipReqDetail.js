Ext.define('XYDYOA.view.material.EditShipReqDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.editshipreqdetail',
	title : '<span class="commoncss">发货申请明细</span>',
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
						xtype : 'displayfield',
						name : 'name',
						fieldLabel : '名称'
					},{
						xtype : 'displayfield',
						name : 'spec',
						fieldLabel : '规格型号'
					},{
						xtype : 'displayfield',
						name : 'order_amount',
						fieldLabel : '订单数量'
					},{
						xtype : 'numberfield',
						name : 'amount',
						fieldLabel : '发货数量'
					},{
						xtype : 'displayfield',
						name : 'unit',
						fieldLabel : '单位'
					},{
						xtype : 'hiddenfield',
						name : 'ship_id'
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