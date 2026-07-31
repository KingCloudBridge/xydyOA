Ext.define('XYDYOA.view.material.ReqInvoice', {
	extend : 'Ext.window.Window',
	alias : 'widget.reqinvoice',
	title : '<span class="commoncss">请求开票</span>',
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
						xtype: "combo",
						name:'invoice_status',
					    fieldLabel: "开票情况",
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"1","name":"新寄"},
		                        {"value":"2","name":"随货"},
		                        {"value":"3","name":"单寄"},
		                        {"value":"4","name":"不开发票"}
		                        ]
		                	}),
                        displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
					},{
						xtype : 'textarea',
						grow: true,
						name : 'invoice_info',
						fieldLabel : '发票信息'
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