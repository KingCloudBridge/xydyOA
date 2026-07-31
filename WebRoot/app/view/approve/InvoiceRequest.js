Ext.define('XYDYOA.view.approve.InvoiceRequest', {
	extend : 'Ext.window.Window',
	alias : 'widget.invoicerequest',
	title : '<span class="commoncss">发货申请</span>',
	layout : 'fit',
	width : 570,
	height : 400,
	closeAction : 'hide',
	shadow : true,
	modal : true,
	titleCollapse : true,
	border : true,
	maximizable : true,
	resizable : true,
	closable : true,
	initComponent : function() {
		this.items = [{	
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				msgTaret : 'side',
				width : 500
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype : 'hiddenfield',
				name : 'prj_code'
			},{
				xtype : 'hiddenfield',
				name : 'task_item_id'
			},{
				xtype : 'displayfield',
				name : 'contract_name',
				fieldLabel : '项目名称'
			},{
				xtype : 'displayfield',
				name : 'hosp_name',
				fieldLabel : '医院'
			},{
				xtype : 'textareafield',
				name : 'hosp_name',
				fieldLabel : '备注'	,
				height : 200,
				allowBlank : false,
				blankText : '不能为空！'
			}]
		}],this.buttons = [{
			text : '提交',
			action : 'save'
		},{
			text : '取消',
			scope : this,
			handler : this.close
		}];
		this.callParent(arguments);
	}
});