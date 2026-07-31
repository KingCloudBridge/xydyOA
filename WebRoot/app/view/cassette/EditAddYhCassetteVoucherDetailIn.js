Ext.define('XYDYOA.view.cassette.EditAddYhCassetteVoucherDetailIn',{
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhcassettevoucherdetailin',
	title: '<span class="commoncss">添加药盒</span>',
	layout: 'fit',
	width: 380,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	voucherId:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTaret: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[{
				xtype : 'textfield',
				name : 'cas_id',
				fieldLabel : '药盒唯一编码',
				value : 'L1600015'
			},{
				xtype : 'hiddenfield',
				name : 'cas_code',
				fieldLabel : 'cas_code'
			},{
				xtype : 'hiddenfield',
				name : 'acct_type',
				fieldLabel : 'acct_type'
			}]
		}],
		this.buttons = [
			{
                text: '添加药盒',
                action: 'save'
            },
            {
                text: '取消',
                scope: this,
                handler: this.close
            }
      	];
            this.callParent(arguments);
	}
})