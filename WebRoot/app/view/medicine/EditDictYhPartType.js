Ext.define('XYDYOA.view.medicine.EditDictYhPartType', {
	extend: 'Ext.window.Window',
	alias: 'widget.editdictyhparttype',
	title: '<span class="commocss">零件类型</span>',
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
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth: 80,
				msgTaret: 'side',
				labelAlign: 'left',
				widht: 300
			},
			bodyPadding: 5,
			frame: true,
			items: [{
				xtype: 'textfield',
				allowBlank: false,
				readOnly: true,
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				fieldLabel:  '零件规格名称(*)',
				blankText: '零件规格名称不能为空！',
				maxLength: 2,
				maxLengthText: '零件规格名称长度不能超过2位',
				name: 'part_type'
			},{
				xtype: 'textfield',
				allowBlank: false,
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				fieldLabel: '零件规格代码(*)',
				blankText: '零件规格代码不能为空！',
				maxLength: 60,
				maxLengthText: '零件规格长度不能超过60位',
				name: 'part_subtype'
			},{
				xtype: 'textfield',
				fieldLabel: '零件规格拼音代码',
				maxLength: 16,
				maxLengthText: '零件规格拼音代码不能超过16位',
				name: 'py_code'
			},{
				xtype: 'textarea',
				fieldLabel: '零件规格备注',
				maxLength: 80,
				maxLengthText: '零件规格备注不能超过80位',
				name: 'part_desc'
			}]
		}],
		this.buttons = [{
 			xtype: 'displayfield',
			value:'蓝色标题的选项必须要有数据'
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