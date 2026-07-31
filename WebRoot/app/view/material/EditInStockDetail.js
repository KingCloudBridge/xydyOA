Ext.define('XYDYOA.view.material.EditInStockDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.editinstockdetail',
	title : '<span class="commoncss">入库明细</span>',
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
						xtype : 'numberfield',
						name : 'in_amount',
						fieldLabel : '入库数量'
					},{
						xtype : 'displayfield',
						name : 'unit',
						fieldLabel : '单位'
					},{
						xtype : 'textfield',
						name : 'lot_no',
						fieldLabel : '批号'
					},{
						xtype : 'textfield',
						name : 'exp_date',
						fieldLabel : '效期'
					},{
						xtype : 'textfield',
						name : 'invoice_no',
						fieldLabel : '发票号'
					},{
						xtype : 'textfield',
						name : 'stock',
						fieldLabel : '库房'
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
					},{
						xtype : 'hiddenfield',
						name : 'kind'
					},{
						xtype : 'hiddenfield',
						name : 'remain_amount'
					},{
						xtype : 'hiddenfield',
						name : 'order_amount'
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