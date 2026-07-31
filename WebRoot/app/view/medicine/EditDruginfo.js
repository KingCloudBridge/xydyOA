Ext.define('XYDYOA.view.medicine.EditDruginfo',{
	extend: 'Ext.window.Window',
	alias: 'widget.editdruginfo',
	title: '<span class="commoncss">药品信息</span>',
	layout: 'fit',
 	width: 700,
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
 				lableWidth: 40,
 				msgTarget: 'side',
 				labelAlign : 'left',
 				margin: '2 15 2 15',
 				width: 300
 			},
 			bodyPadding: 5,
 			frame: true,
 			layout: {
		        type : 'table',
		        columns : 2
		    },
			items: [{
				xtype: 'textfield',
				fieldLabel: '药品编码',
				readOnly: true,
				fieldStyle: 'color:black;background:transparent;',
				name: 'drug_code',
				tabIndex: 0
			},{
				xtype: 'datefield',
				fieldLabel: '更新日期',
				readOnly: true,
				fieldStyle: 'color:black;background:transparent;',
				format: 'Y-m-d H:i:s',
				value: new Date(),
				name: 'reg_date',
				tabIndex: 13
			},{
				xtype: 'textfield',
				fieldLabel: '药品商用名',
				maxLength: 150,
				maxLengthText: '药品商用名长度不能超过150位',
				name: 'drug_goodsname',
				tabIndex: 1
			},{
				xtype: 'selector',
//				readOnly: true,
				fieldLabel: '医院名称(*)',
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				name: 'source_hosp',
				store: Ext.create('XYDYOA.store.AgencyData'),
				hiddenName : 'hosp_code',
				allowBlank: false,
				value: '',
				blankText: '此项为必填项',
				tabIndex: 14
			},{
				xtype: 'textfield',
				allowBlank: false,
				fieldLabel: '药品通用名',
				blankText: '药品通用名不能为空',
				maxLength: 150,
				maxLengthText: '药品名称长度不能超过150位',
				name: 'drug_name',
				tabIndex: 2
			},{
//				xtype: 'textfield',
				fieldLabel: '高低杯',
//				maxLength: 70,
//				maxLengthText: '高低杯长度不能超过70位',
//				name: 'cup'
				xtype : 'combo',
				name : 'cup',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['S', 'S'], ['SS', 'SS']
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				value: '',
				queryMode : 'local',
				tabIndex: 15
			},{
				xtype: 'textfield',
				fieldLabel: '药品英文名',
				maxLength: 150,
				maxLengthText: '药品英文名长度不能超过150位',
				name: 'drug_ename',
				tabIndex: 3
			},{
//				xtype: 'textfield',
//				fieldLabel: '羽根',
//				maxLength: 80,
//				maxLengthText: '羽根长度不能超过80位',
//				name: 'vane'
				xtype : 'selector',
				name : 'vane',
				fieldLabel : '羽根',
				hiddenName : 'vane_code',
				value : "",
				store : Ext.create('XYDYOA.store.YhPartTypeData'),
				tabIndex: 16
			},{
				xtype: 'textfield',
				fieldLabel: '规格',
				maxLength: 70,
				maxLengthText: '规格长度不能超过70位',
				name: 'drug_spec',
				tabIndex: 4
				},{
//				xtype: 'numberfield',
				fieldLabel: '杯号',
//				name: 'slidingholder'
				xtype : 'combo',
				name : 'slidingholder',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [[1, 1], [2, 2]
									, [3, 3], [4, 4]
									, [5, 5], [6, 6]
									, [7, 7], [8, 8]
									, [9, 9],[10, 10]
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				value: '',
				queryMode : 'local',
				tabIndex: 17
			},{
				xtype: 'selector',
				labelStyle: 'color:blue;font-weight:bold;',
				fieldLabel: '厂家',
				name: 'manufacture_name',
				store: Ext.create('XYDYOA.store.YhManufactureData'),
				hiddenName : 'manufacture',
				allowBlank: false,
				value: '',
				blankText: '此项为必填项',
				tabIndex: 5
			},{
//				xtype: 'numberfield',
				fieldLabel: '下出口',
//				name: 'tip'
				xtype : 'combo',
				name : 'tip',
				minChars : 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [[75, 75], [80, 80]
									, [85, 85], [90, 90]
									, [95, 95], [100, 100]
									, [105, 105], [110, 110]
									, [115, 115], [120, 120]
									, [125, 125], [135, 135]
									, [145, 145], [155, 155]
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				queryMode : 'local',
				tabIndex: 18
			},{
//				xtype: 'textfield',
				fieldLabel: '药品类型',
//				maxLength: 80,
//				maxLengthText: '药品类型长度不能超过80位',
//				name: 'drug_type'
				xtype : 'combo',
				name : 'drug_type',
				minChars : 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['T', 'T'], ['C', 'C']
									, ['L', 'L']]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable : false,
				typeAhead : true,
				queryMode : 'local',
				tabIndex: 6
			},{
//				xtype: 'textfield',
				fieldLabel: '挡片',
//				maxLength: 100,
//				maxLengthText: '挡片长度不能超过100位',
//				name: 'partition_plate'
				xtype : 'combo',
				name : 'partition_plate',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['A', 'A'], ['B', 'B']
									, ['C', 'C'], ['D', 'D']
									, ['E', 'E'],['N/A'],['长刷','长刷'],['短刷','短刷'],['BELT','BELT'],['长上','长上'],['长下','长下'],['短上','短上'],['短下','短下']]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				value: '',
				queryMode : 'local',
				tabIndex: 19
			},{
				xtype: 'textfield',
				fieldLabel: '药品形状',
				maxLength: 100,
				maxLengthText: '药品形状不能超过100位',
				name: 'shape_pattern',
				tabIndex: 7
			},{
				xtype: 'numberfield',
				fieldLabel: '挡片高度',
				name: 'ppheight',
				minValue : 0,
				tabIndex: 20
			},{
				xtype: 'numberfield',
				fieldLabel: '药品长度',
				minValue : 0,
				name: 'drug_length',
				tabIndex: 8
			},{
//				xtype: 'textfield',
				fieldLabel: '十转电机',
//				maxLength: 100,
//				maxLengthText: '十转电机长度不能超过100位',
//				name: 'rpm'
				xtype : 'combo',
				name : 'rpm',
				minChars : 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['10转', '10转'], ['胶粘', '胶粘'], ['10转&胶粘', '10转&胶粘']
									, ['其它', '其它']
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
//				editable: false,
				typeAhead : true,
				queryMode : 'local',
				tabIndex: 21
			},{
				xtype: 'numberfield',
				fieldLabel: '药品宽度',
				minValue : 0,
				name: 'drug_width',
				tabIndex: 9	
			},{
				xtype: 'textfield',
				fieldLabel: '剪短',
				maxLength: 80,
				maxLengthText: '剪短长度不能超过80位',
				name: 'gue_flag',
				tabIndex: 22
//				width: 600,
//				colspan : 2	
			},{
				xtype: 'numberfield',
				fieldLabel: '药品厚度',
				minValue : 0,
				name: 'drug_depth',
				tabIndex: 10
			},{
				xtype: 'textfield',
				fieldLabel: '以往羽根',
				maxLength: 100,
				maxLengthText: '旧羽根号长度不能超过100位',
				name: 'olddb_vane',
				tabIndex: 23
			},{
				xtype: 'textfield',
				fieldLabel: '易潮解',
				maxLength: 100,
//				colspan : 2,
//				width: 300,
				maxLengthText: '易潮解长度不能超过100位',
				name: 'wet_flag',
				tabIndex: 11
			},{
				xtype: 'textfield',
				fieldLabel: '拼音代码',
				maxLength: 16,
				maxLengthText: '易拼音代码长度不能超过16位',
				name: 'py_code',
				tabIndex: 24
			},{
				xtype: 'textfield',
				fieldLabel: '软胶囊',
				maxLengthText: '软胶囊长度不能超过20位',
				name: 'soft_capsule',
				tabIndex: 12
			},{
				xtype: 'textfield',
				fieldLabel: '药品状态',
				xtype : 'combo',
				name : 'open_flag',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore({
							fields : ['code', 'name'],
							data : [['0', '未开放'], ['1', '开放'], ['2', '作废']
									]
						}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
				typeAhead : true,
				value: '1',
				queryMode : 'local',
				tabIndex: 15
			},{
					xtype: 'hidden',
					name: 'pharm_code'
//			},{
//				xtype : 'label',
//				html : '<span style="font-weight:bold;">备注：</span>',
//				colspan : 2
			},{
				xtype: 'textarea',
 				fieldLabel: '备注',
 				maxLength: 150,
 				maxLengthText: '备注长度不能超过150位',
 				colspan : 2,
 				rowspan: 4,
 				width: 630,
 				labelAlign: 'left',
 				name: 'remark1',
 				tabIndex: 25
			}]
		}],
		this.buttons =[{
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