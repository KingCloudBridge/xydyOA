Ext.define('XYDYOA.view.material.ResponseInvoice', {
	extend : 'Ext.window.Window',
	alias : 'widget.responseinvoice',
	title : '<span class="commoncss">录入发票金额</span>',
	layout : 'fit',
	width : 500,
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
				labelWidth : 120,
				msgTarget : 'side',
				width : 400
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype : 'displayfield',
						name : 'invoice_info',
						fieldLabel : '发票信息'
					},{
						xtype : 'textfield',
						name : 'invoice_no',
						allowBlank : false,
						fieldLabel : '发票号'
					},{
						xtype : 'datefield',
						name : 'invoice_time',
						fieldLabel : '开票时间',
						allowBlank : false,
						format:'Y-m-d H:i:s'
					},{
						xtype : 'numberfield',
						name : 'money',
						allowBlank : false,
						fieldLabel : '发票金额'
					},{
						xtype : 'hiddenfield',
						name : 'sorder_id'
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