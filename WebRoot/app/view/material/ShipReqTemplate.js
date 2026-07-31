Ext.define('XYDYOA.view.material.ShipReqTemplate', {
	extend : 'Ext.window.Window',
	alias : 'widget.shipreqtemplate',
	title : '<span class="commoncss">修改发货模板</span>',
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
				width : 400,
				msgTarget : 'side'
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype : 'textarea',
						name : 'address',
						grow: true,
						height : 50,
						width : 400,
						fieldLabel : '发货地址'
					},{
						xtype : 'textfield',
						name : 'relationship',
						fieldLabel : '联系人'
					},{
						xtype : 'textfield',
						name : 'tel',
						fieldLabel : '电话'
					},{
						xtype : 'textarea',
						grow: true,
						height : 200,
						width : 400,
						name : 'memo',
						fieldLabel : '备注'
					}]
		} ], this.buttons = [ {
			text : '保存',
			action : 'saveTemplate'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});