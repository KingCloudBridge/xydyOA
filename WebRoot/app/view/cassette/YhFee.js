Ext.define('XYDYOA.view.cassette.YhFee', {
    extend: 'Ext.window.Window',
    alias : 'widget.yhfee',
	title : '<span class="commoncss">回款确认</span>',
	layout : 'fit',
	width : 370,
	height : 400,
	closeAction : 'hide',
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
				name: 'claim_id',
				fieldLabel: '<span style="color:red;">回款单号*</span>',
				allowBlank:false
			},{
				xtype: 'textfield',
				name: 'payer',
				fieldLabel: '<span style="color:red;">付款人*</span>',
				allowBlank:false
			},{
			    xtype: "checkbox",
			    name:"selectType",
			    width:150,
			    height:30,
			    checked:false,
			    boxLabel:"无回款单号"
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