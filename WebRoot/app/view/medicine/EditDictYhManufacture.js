Ext.define('XYDYOA.view.medicine.EditDictYhManufacture',{
	extend: 'Ext.window.Window',
	alias: 'widget.editdictyhmanufacture',
	title: '<span class="commocss">药品厂家</span>',
	layout: 'fit',
	width: 380,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	saveOrUpdate: '',
	initComponent: function() {
		this.items =[{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth: 80,
				msgTarget: 'side',
				labelAlign: 'left',
				widht: 300
			},
			bodyPadding: 5,
			frame: true,
			items: [{
				xtype: 'textfield',
				readOnly: true,
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				fieldLabel: '药品厂家编码(*)',
				maxLength: 16,
				maxLengthText: '药品厂家编码长度不能超过16位',
				name: 'code'
			},{
				xtype: 'textfield',
				fieldLabel: '药品厂家名称',
				maxLength: 160,
				maxLengthText: '药品厂家名称长度不能超过160位',
				name: 'name'
			},{
				xtype: 'textfield',
				fieldLabel: '拼音代码',
				maxLength: 160,
				maxLengthText: '拼音代码长度不能超过16位',
				name: 'py_code'
			}]
		}],
		this.buttons = [{
			xtype: 'displayfield',
			value: '蓝色标题的选项必须要有数据'
		},{
			text: '保存',
			action: 'save'
		},{
			text: '取消',
			scope: this,
			handler: this.close
		}];
		this.callParent(arguments);
	}
})