Ext.define('XYDYOA.view.medicine.EditDictYhHospAtfCasInfo', {
	extend: 'Ext.window.Window',
	alias: 'widget.editdictyhhospatfcasinfo',
	title: '<span class="commocss">药盒信息</span>',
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
				widht: 330
			},
			bodyPadding: 5,
			frame: true,
			items: [{
				xtype: 'selector',
//				readOnly: true,
				fieldLabel: '医院名称(*)',
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				name: 'hosp_name',
				store: Ext.create('XYDYOA.store.AgencyData'),
				hiddenName : 'hosp_code',
				allowBlaank: false,
				value: '',
				blankText: '此项为必填项'
			},{
//				xtype: 'textfield',
//				labelStyle: 'color:blue;font-weight:bold;',
//				fieldStyle: 'color:black;background:transparent;',
//				fieldLabel: '药盒类型(*)',
//				maxLength: 4,
//				maxLengthText: '药盒类型长度不能超过4位',
//				name: 'cas_code'
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				fieldLabel: '药盒类型(*)',
				xtype : 'combo',
				name : 'cas_code',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['L', '蓝色药盒'], ['Z', '棕色药盒']
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				value: '',
				queryMode : 'local'
			},{
				xtype: 'textfield',
				fieldLabel: '设备类型',
				maxLength: 40,
				maxLengthText: '设备型号长度不能超过40位',
				name: 'machine_type'
			},{
				xtype: 'numberfield',
				fieldLabel: '设备台数',
				minValue : 0,
				name: 'machine_qty'			
			},{
				xtype: 'numberfield',
				fieldLabel: '设备配备药盒数量',
				minValue : 0,
				name: 'machine_cas_qty',
				value : 0
			},{
				xtype: 'textfield',
				fieldLabel: '已发药盒数量',
				minValue : 0,
				name: 'send_cas_qty',
				readOnly : true
			},{
				xtype: 'textfield',
				fieldLabel: '返回公司药盒数量',
				minValue : 0,
				name: 'return_cas_qty',
				readOnly : true
			},{
				xtype: 'textfield',
				fieldLabel: '已发出的付费药盒数量',
				minValue : 0,
				name: 'pay_cas_qty',
				readOnly : true
			},{
				xtype: 'numberfield',
				fieldLabel: '历史付费药盒数量',
				minValue : 0,
				name: 'his_pay_cas_qty',
				value : 0
			},{
				xtype: 'textfield',
				fieldLabel: '医院已有药盒数量',
				minValue : 0,
				name: 'real_cas_qty',
				readOnly : true
			},{
				xtype: 'numberfield',
				fieldLabel: '历史已有药盒数量',
				minValue : 0,
				name: 'his_real_cas_qty'			
			},{
				xtype: 'textfield',
				fieldLabel: '剩余可用药盒数量',
				minValue : 0,
				name: 'remain_cas_qty',
				readOnly : true
			},{
//				xtype: 'textfield',
//				fieldLabel: '项目名称',
//				name: 'prop_type'
				fieldLabel: '项目名称',
				xtype : 'combo',
				name : 'prop_type',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['0', 'xydy项目'], ['1', 'OEM']
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				value: '',
				queryMode : 'local'
			},{
				xtype: 'textfield',
				fieldLabel: '经销商代码',
				maxLength: 32,
				maxLengthText: '经销商代码长度不能超过32位',
				name: 'agency_code'
			},{
				xtype: 'datefield',
				fieldLabel: '药盒第一次发货时间',
				format: 'Y-m-d H:i:s',
				name: 'first_ship_date'
			},{
				xtype: 'datefield',
				fieldLabel: '药盒最后发货时间',
				format: 'Y-m-d H:i:s',
				name: 'last_ship_date'
			},{
				xtype: 'textarea',
				fieldLabel: '设备备注',
				maxLength: 160,
				maxLengthText: '机器备注长度不能超过160位',
				name: 'machine_desc'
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