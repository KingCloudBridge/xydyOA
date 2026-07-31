Ext.define('XYDYOA.view.financial.EditSaleOrder', {
	extend : 'Ext.window.Window',
	alias : 'widget.editsaleorder',
	title : '<span class="commoncss">回款信息</span>',
	layout : 'fit',
	width : 450,
	height : 400,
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
				msgTarget : 'side'
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype : 'numberfield',
						name : 'remitMoney',
						allowBlank : false,
						blankText : '回款金额不能为空！',
						fieldLabel : '回款金额'
					},{
						xtype : 'textarea',
						grow: true,
						anchor    : '100%',
						height : 300,
						width : 400,
						fieldLabel : '回款备注',
						name : 'remitMemo'
					},{
						xtype : 'hiddenfield',
						name : 'remitId'
					},{
						xtype : 'hiddenfield',
						name : 'sorderId'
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