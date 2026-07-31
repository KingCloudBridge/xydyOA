Ext.define('XYDYOA.view.material.EditPurchaseReqDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.editpurchasereqdetail',
	title : '<span class="commoncss">采购申请明细</span>',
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
						fieldLabel : '数量'
					},{
						xtype : 'displayfield',
						name : 'unit',
						fieldLabel : '单位'
					},{
						xtype : 'numberfield',
						name : 'amount',
						fieldLabel : '数量'
					},{
						xtype : 'selector',
						name : 'agency_name',
	        			fieldLabel : '请选择供应商',
	        			hiddenName : 'agency_code',
	        			store : Ext.create('XYDYOA.store.DictSupplierData')
					},{
						xtype : 'hiddenfield',
						name : 'req_id'
					},{
						xtype : 'hiddenfield',
						name : 's_id'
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