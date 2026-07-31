Ext.define('XYDYOA.view.cassette.YhCassetteInvoiceNotice', {
    extend: 'Ext.window.Window',
    alias : 'widget.yhcassetteinvoicenotice',
	title : '<span class="commoncss">开票通知</span>',
	layout : 'fit',
	width : 350,
	height : 420,
	closeAction : 'close',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side',
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype: 'hiddenfield',
				name: 'ids'
			},{
				xtype: 'textfield',
				name: 'invoice_no',
				fieldLabel: '回款单号'
			},{
				xtype: 'textfield',
				name: 'payer',
				fieldLabel: '付款人'
			},{
				xtype: 'textfield',
				name: 'order_no',
				fieldLabel: '订单编号'
			},{
				xtype: 'textfield',
				name: 'final_user',
				fieldLabel: '最终用户'
			},{
				xtype: 'textfield',
				name: 'company_name',
				fieldLabel: '<span style="color:red;">公司名*</span>',
				allowBlank:false
			},{
				xtype: "combo",
			    fieldLabel: "发票类型",
			    name:'invoice_type',
			    displayField: 'name',
	            valueField: 'value',
	            value : '增值税专用发票',
	            typeAhead:false,
	            editable:false,
			    store: Ext.create('Ext.data.Store', {
	                fields: ['value', 'name'],
	                data: [
	                    {"value":"增值税专用发票","name":"增值税专用发票"},
	                    {"value":"增值税普通发票","name":"增值税普通发票"}
	            	]
	            })
			},{
				xtype: 'textfield',
				name: 'company_address',
				fieldLabel: '公司地址'
			},{
				xtype: 'textfield',
				name: 'tax_number',
				fieldLabel: '<span style="color:red;">税号*</span>',
				allowBlank:false
			},{
				xtype: 'textfield',
				name: 'bank',
				fieldLabel: '开户行'
			},{
				xtype: 'textfield',
				name: 'bank_account',
				fieldLabel: '账号'
			},{
				xtype: 'textfield',
				name: 'mail_address',
				fieldLabel: '发票邮寄地址'
			},{
				xtype: 'textfield',
				name: 'invoice_account',
				fieldLabel: '<span style="color:red;">开票金额*</span>',
				allowBlank:false
			}]
		}],
        this.buttons = [{
			text : '提交',
			action : 'submit'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		}];

        this.callParent(arguments);
    }

});