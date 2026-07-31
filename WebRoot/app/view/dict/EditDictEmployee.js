Ext.define('XYDYOA.view.dict.EditDictEmployee', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictemployee',
	title : '<span class="commoncss">修改员工信息</span>',
	layout : 'fit',
	width : 1230,
	maxHeight : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 70,
				labelAlign : 'right',
				width : 200,
				msgTarget : 'side'
			},
			bodyPadding : 5,
			frame : true,
			width : 1200,
//			layout : 'column',
			layout: {
		        type : 'table',
		        columns : 6
		    },
			items : [ {
				xtype : 'label',
				html : '<span style="font-weight:bold;">基本信息：</span>',
				colspan : 6
			}, {
				xtype : 'textfield',
				fieldLabel : '员工编码',
				readOnly : true,
				name : 'code',
				regex : /^[0-9]*$/
			}, {
				xtype : 'textfield',
				allowBlank : false,
				blankText : '不能为空！',
				fieldLabel : '姓名',
				name : 'name'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '拼音编码',
				name : 'py_code'
			}, {
				xtype : 'combo',
				name : 'deleted_flag',
				fieldLabel : '是否停用',
				minChars : 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : 'Public',
				valueField : 'code',
				displayField : 'name',
				editable : 'false',
				typeAhead : true,
				value : '0',
				queryMode : 'local'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '是否参考勤',
			    vertical: true,
			    items: [{
			            boxLabel: "参加",
			            checked: true,
			            name: "attendance_flag",
			            inputValue: "1"
			        },{
			            boxLabel: "不参加",
			            name: "attendance_flag",
			            inputValue: "0"
			        }]
			},{
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '地区',
				name : 'region'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '性别',
			    vertical: false,
			    items: [{
			            boxLabel: "男",
			            name: "gender",
			            checked: true,
			            inputValue: "0"
			        },{
			            boxLabel: "女",
			            name: "gender",
			            inputValue: "1"
			        }]
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '职位',
				name : 'position'
			}, {
				xtype : 'combo',
				name : 'roleId',
				fieldLabel : '用户角色',
				editable : false,
				store : 'Role',
				displayField : 'role_name',
				valueField : 'role_id',
				queryMode : 'local',
				allowBlank : false,
				blankText : '该项为必填项'
			} , {
				xtype : 'selector',
				name : 'report_to_ref',
				fieldLabel : '汇报对象',
				allowBlank : false,
				hiddenName : 'report_to',
				store : Ext.create('XYDYOA.store.EmployeeData')
			}, {
				xtype : 'datefield',
				name : 'entry_date',
				fieldLabel : '入职日期',
				allowBlank : true,
				blankText : '不能为空！',
				format : 'Y-m-d',
				maxValue: new Date(),
				editable : false
			}, {
				xtype : 'selector',
				name : 'dept_code_ref',
				fieldLabel : '所属部门',
				allowBlank : false,
				hiddenName : 'dept_code',
				store : Ext.create('XYDYOA.store.DeptData')
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '身份证号',
				name : 'id_card_no'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '生日月份',
				name : 'month_of_birth'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '试用期截止',
				name : 'trial_expiration_date'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '户籍',
			    vertical: true,
			    items: [{
			            boxLabel: "非农业",
			            name: "census_register",
			            checked: true,
			            inputValue: "0"
			        },{
			            boxLabel: "农业",
			            name: "census_register",
			            inputValue: "1"
			        }]
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '社保缴纳地',
				name : 'social_insurance_location'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '最高学历',
				name : 'highest_education_degree'
			},{
				xtype: 'radiogroup',
			    fieldLabel: '审批等级',
			    vertical: true,
			    items: [{
			            boxLabel: "三级",
			            name: "audit_level",
			            checked: true,
			            inputValue: "3"
			        },{
			            boxLabel: "二级",
			            name: "audit_level",
			            inputValue: "2"
			        }]
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '获得证书',
				name : 'certificate_gained',
				colspan : 5
			}, {
				xtype : 'label',
				html : '<span style="font-weight:bold;">联系方式：</span>',
				colspan : 6
			}, {
				xtype : 'textfield',
				allowBlank : false,
				blankText : '不能为空！',
				fieldLabel : '手机号',
				name : 'contact_mobile_phone'
			}, {
				xtype : 'textfield',
				allowBlank : false,
				blankText : '不能为空！',
				fieldLabel : '微信号',
				name : 'contact_weichat_no'
			}, {
				xtype : 'textfield',
				allowBlank : false,
				blankText : '不能为空！',
				fieldLabel : 'E-Mail',
				name : 'contact_email',
				colspan : 4
			}, {
				xtype : 'label',
				html : '<span style="font-weight:bold;">劳动合同：</span>',
				colspan : 6
			}, {
				xtype : 'numberfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '份数',
				name : 'contract_copies'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '保密协议',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "contract_has_confidentiality_agreement",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "contract_has_confidentiality_agreement",
			            inputValue: "1"
			        }]
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '类型',
				name : 'contract_type'
			}, {
				xtype : 'datefield',
				name : 'contract_expiration_date',
				fieldLabel : '截止日期',
				allowBlank : true,
				blankText : '不能为空！',
				format : 'Y-m-d',
				editable : false
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '劳动合同1',
				name : 'contract_no1'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '劳动合同2',
				name : 'contract_no2'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '劳动合同3',
				name : 'contract_no3',
				colspan : 6
			}, {
				xtype : 'label',
				html : '<span style="font-weight:bold;">入职资料：</span>',
				colspan : 6
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '个人资料',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_personal_infomation",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_personal_infomation",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '照片',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_photo",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_photo",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '户口本',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_residence_booklet",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_residence_booklet",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '身份证',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_id_card",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_id_card",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '毕业/资格证',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_graduation_certificate",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_graduation_certificate",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '员工手册',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_employee_booklet",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_employee_booklet",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '离职证明',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_dimission_certificate",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_dimission_certificate",
			            inputValue: "1"
			        }]
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '实习协议',
			    vertical: true,
			    items: [{
			            boxLabel: "无",
			            name: "entryinfo_has_trainee_agreement",
			            inputValue: "0"
			        },{
			            boxLabel: "有",
			            checked: true,
			            name: "entryinfo_has_trainee_agreement",
			            inputValue: "1"
			        }],
					colspan : 5
			}, {
				
				
				xtype : 'label',
				html : '<span style="font-weight:bold;">笔记本领用：</span>',
				colspan : 6
			}, {
				xtype : 'datefield',
				name : 'notebook_receive_date',
				fieldLabel : '领用日期',
				allowBlank : true,
				blankText : '不能为空！',
				format : 'Y-m-d',
				maxValue: new Date(),
				editable : false
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '笔记本品牌',
				name : 'notebook_brand'
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '笔记本型号',
				name : 'notebook_model',
				colspan : 4
			}, {
				
				
				xtype : 'label',
				html : '<span style="font-weight:bold;">资产领用：</span>',
				colspan : 6
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '台式机',
				name : 'asset_desktop_computer',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '笔记本',
				name : 'asset_notebook',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '移动网卡',
				name : 'asset_mobile_network_card',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '移动硬盘',
				name : 'asset_mobile_hdd',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '手机',
				name : 'asset_mobile_phone',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '名片',
				name : 'asset_business_card',
				width : 600,
				colspan : 3
			}, {
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '社保/公积金资料',
				name : 'asset_social_insurance_and_accumulation_fund_info',
				width : 600,
				colspan : 3
			} ]
		} ], 
		this.buttons = [ {
			text : '保存',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});