Ext.define('XYDYOA.view.material.EditExpress', {
	extend : 'Ext.window.Window',
	alias : 'widget.editexpress',
	title : '<span class="commoncss">物流公司</span>',
	layout : 'fit',
	width : 250,
	height : 120,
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
				width : 220
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype: "combo",
						name:'express_flag',
					    fieldLabel: "物流公司",
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"0","name":"未设置"},
		                        {"value":"1","name":"公司"},
		                        {"value":"2","name":"四通"}
		                        ]
		                	}),
                        displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
					},{
						xtype : 'hiddenfield',
						name : 'ship_id'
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