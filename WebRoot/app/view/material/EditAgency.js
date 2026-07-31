Ext.define('XYDYOA.view.material.EditAgency', {
	extend : 'Ext.window.Window',
	alias : 'widget.editagency',
	title : '<span class="commoncss">买方及开票信息</span>',
	layout : 'fit',
	width : 1000,
	height : 300,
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
				width : 950
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype : 'selector',
						name : 'agency_name',
	        			fieldLabel : '请选择买方',
	        			hiddenName : 'agency_code',
						gridWidth:300,
	        			store : Ext.create('XYDYOA.store.BuyersData')
					},{
						xtype: "combo",
						name:'serial_id',
					    fieldLabel: "最终客户",
					    store: 'DictAgencyAddress',
		                valueField: 'serial_id',
		                // Template for the dropdown menu.
		                // Note the use of "x-boundlist-item" class,
		                // this is required to make the items selectable.
		                tpl: Ext.create('Ext.XTemplate',
		                        '<tpl for=".">',
		                            '<div class="x-boundlist-item">{hosp_name}-{address}-{relationship}-{tel}-{memo}</div>',
		                        '</tpl>'
		                    ),
	                    // template for the content inside text field
	                    displayTpl: Ext.create('Ext.XTemplate',
	                        '<tpl for=".">',
	                            '{hosp_name}-{address}-{relationship}-{tel}-{memo}',
	                        '</tpl>'
	                    )
					},{
						xtype: "combo",
						name:'invoice_status',
					    fieldLabel: "开票类型",
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"1","name":"发票先寄"},
		                        {"value":"2","name":"发票随货"},
		                        {"value":"3","name":"发票后寄"},
		                        {"value":"4","name":"不开发票"},
		                        {"value":"5","name":"等待通知"}
		                        ]
		                	}),
                        displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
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