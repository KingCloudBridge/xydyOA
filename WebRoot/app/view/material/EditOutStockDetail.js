Ext.define('XYDYOA.view.material.EditOutStockDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.editoutstockdetail',
	title : '<span class="commoncss">出库单明细</span>',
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
						name : 'amount',
						fieldLabel : '发货数量'
					},{
						xtype : 'displayfield',
						name : 'unit',
						fieldLabel : '单位'
					},{
						xtype : 'textfield',
						name : 'lot_no',
						fieldLabel : '批号'
					},{
						xtype : 'hiddenfield',
						name : 'ship_id'
					},{
						xtype : 'hiddenfield',
						name : 's_id'
					},{
						xtype : 'hiddenfield',
						name : 'kind'
					}]
		} ], this.buttons = [ {
			text : '保存',
			action : 'saveShipReqLotNo'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});