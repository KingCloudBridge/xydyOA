Ext.define('XYDYOA.view.material.EditPurchaseOrder', {
	extend : 'Ext.window.Window',
	alias : 'widget.editpurchaseorder',
	title : '<span class="commoncss">采购申请单</span>',
	layout : 'fit',
	width : 650,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 600
			},
			bodyPadding : 5,
			maxHeight : 650,
			autoScroll : true,
			frame : true,
			items : [{
						xtype : 'textarea',
						grow: true,
						anchor    : '100%',
						height : 480,
						width : 600,
						fieldLabel : '备注信息',
						name : 'memo'
					},{
						xtype : 'hiddenfield',
						name : 'order_id'
					 },{
						xtype : 'hiddenfield',
						name : 'order_no'
					 },{
						xtype : 'hiddenfield',
						name : 'is_inland',
						value:'1'
					 }]
		} ],
		this.buttons = [ {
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