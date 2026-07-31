Ext.define('XYDYOA.view.material.EditSaleOrderDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.editsaleorderdetail',
	title : '<span class="commoncss">销售订单明细</span>',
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
		this.items = [{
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
						fieldLabel : '规格'
					},{
						xtype : 'displayfield',
						name : 'unit',
						fieldLabel : '单位'
					},{
						xtype : 'numberfield',
						name : 'amount',
						fieldLabel : '数量'
					},{
						xtype : 'numberfield',
						name : 'price',
						fieldLabel : '单价'
					},{
						xtype : 'hiddenfield',
						name : 'sorder_id'
					},{
						xtype : 'hiddenfield',
						name : 's_id'
					},{
						xtype : 'hiddenfield',
						name : 'kind'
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