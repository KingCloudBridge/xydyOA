/**
 * 代理协议字典编辑视图
 * @author Pumbaa
 * 2015-5-19 10:38:25
 */
Ext.define('XYDYOA.view.dict.EditDictAgreement', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictagreement',
	title : '<span class="commoncss">代理协议信息</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
//	animateTarget : Ext.getBody(),
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [ {
				xtype : 'hiddenfield',
				name : 'agree_code',
				value : '-1'
			},{
				xtype : 'textfield',
				name : 'agree_title',
				fieldLabel : '协议标题',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'textareafield',
				name : 'agree_content',
				fieldLabel : '内容',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				fieldLabel : '组织机构',
				gridTitle : '组织机构列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'agree_agency_name',
				hiddenName : 'agree_agency',
				store : Ext.create('XYDYOA.store.AgencyData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				fieldLabel : '我方最终批准人',
				gridTitle : '批准人列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'sign_emp_name',
				hiddenName : 'sign_emp',
				store : Ext.create('XYDYOA.store.EmployeeData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'datefield',
				name : 'sign_date',
				fieldLabel : '最终批准日期',
				allowBlank : false,
				blankText : '不能为空！',
				format : 'Y-m-d',
				editable : false
			}, {
				xtype : 'datefield',
				name : 'begin_date',
				fieldLabel : '开始日期',
				allowBlank : false,
				blankText : '不能为空！',
				format : 'Y-m-d',
				editable : false
			}, {
				xtype : 'datefield',
				name : 'end_date',
				fieldLabel : '截止日期',
				allowBlank : false,
				blankText : '不能为空！',
				format : 'Y-m-d',
				editable : false
			}, {
			    xtype: 'radiogroup',
			    fieldLabel: '授权方式',
			    vertical: false,
			    items: [
			        {
			            boxLabel: "区域授权",
			            name: "grant_type",
			            inputValue: "0"
			        },
			        {
			            boxLabel: "项目授权",
			            name: "grant_type",
			            inputValue: "1"
			        }
			    ]
			}, {
				xtype : 'selector',
				fieldLabel : '项目代码',
				gridTitle : '项目列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'prj_code_name',
				hiddenName : 'prj_code',
				store : Ext.create('XYDYOA.store.ProjectData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				fieldLabel : '第一联系人',
				gridTitle : '联系人列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'contact_code1_name',
				hiddenName : 'contact_code1',
				store : Ext.create('XYDYOA.store.ContactsData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				fieldLabel : '第二联系人',
				gridTitle : '人员列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'contact_code2_name',
				hiddenName : 'contact_code2',
				store : Ext.create('XYDYOA.store.ContactsData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'textareafield',
				name : 'memo',
				fieldLabel : '备注',
				allowBlank : false,
				blankText : '不能为空！',
				value : '无'
			}, {
				xtype : 'filefield',
				name : 'img',
				fieldLabel : '附件',
				buttonText : '浏览',
				emptyText: '保持空将不会更改已保存的图片'
			} ]
		} ], this.buttons = [ {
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