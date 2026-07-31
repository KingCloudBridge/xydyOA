/**
 * 药盒零件信息字典编辑视图
 * aaron
 */
 Ext.define('XYDYOA.view.medicine.EditYhPartinfo', {
 	extend: 'Ext.window.Window',
 	alias: 'widget.edityhpartinfo',
 	title: '<span class="commoncss">药盒零件信息</span>',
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
 				msgTarget: 'side',
 				width: 300
 			},
 			bodyPadding: 5,
 			frame: true,
 			items: [{
 				xtype: 'textfield',
 				allowBlank: false,
 				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
 				fieldLabel: '零件编号(*)',
 				blankText: '药盒零件编号不能为空！',
 				readOnly: false,
 				maxLength: 4,
 				maxLengthText: '药盒零件名称长度不能超过4位',
 				name: 'part_code'
 			},{
 				xtype: 'textfield',
 				allowBlank: false,
 				labelStyle: 'color:blue;font-weight:bold;',
 				fieldLabel: '零件名称',
 				blankText: '药盒零件名称不能为空！',
 				maxLength: 80,
 				maxLengthText: '药盒零件名称长度不能超过80位',
 				name: 'part_name'
 			},{
 				xtype: 'textfield',
 				fieldLabel: '零件类型',
 				blankText: '药盒零件类型不能为空！',
 				maxLength: 24,
 				maxLengthText: '药盒零件类型长度不能超过24位',
 				name: 'part_type'
 			},{
 				xtype: 'textfield',
 				fieldLabel: '零件规格',
 				blankText: '药盒零件规格不能为空！',
 				maxLength: 40,
 				maxLengthText: '药盒零件规格长度不能超过40位',
 				name: 'part_spec'
 			},{
 				xtype: 'textarea',
 				fieldLabel: '备注',
 				maxLength: 100,
 				maxLengthText: '备注长度不能超过100位',
 				name: 'remark'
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