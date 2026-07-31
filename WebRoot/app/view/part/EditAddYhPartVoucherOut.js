Ext.define('XYDYOA.view.part.EditAddYhPartVoucherOut',{
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhpartvoucherout',
	title: '<span class="commoncss">零件出库单</span>',
	layout: 'fit',
	width: 380,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	saveOrUpdate:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTarget: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[
			{
				xtype : 'textfield',
				name : 'part_voucher_no',
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				readOnly: true,
				fieldLabel : '编号(*)'
			},
			{
				xtype : 'datefield',
				name : 'part_voucher_date',
				fieldLabel : '出库日期',
				format : 'Y-m-d',
				allowBlank: false,
				blankText: '出库日期不能为空',
				value: new Date()
//				maxValue: new Date()
			},
			{
				xtype: 'combo',
				name: 'acct_type',
				fieldLabel: '出库类型',
				minChars : 6,
				queryDelay: 300,
				triggerAction: 'all',
				store: Ext.create('XYDYOA.store.YhPartVoucherOutData'),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
				editable: false,
//				typeAhead : true,
				allowBlank: false,
				blankText: '出库类型不能为空',
				queryMode : 'local',
				value: '22'
			},
			{
				xtype: 'textarea',
				name: 'remark',
				maxLength: 70,
				maxLengthText: '机器备注长度不能超过70位',
				fieldLabel: '备注'
			},
			{
				xtype: 'hidden',
				name: 'opt_emp'
			}]
		}],
		this.buttons = [
			{
                text: '保存',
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