/**
 * 联系人字典编辑视图
 * @author Pumbaa
 * 2015-5-19 15:02:37
 */
Ext.define('XYDYOA.view.dict.EditAnencyContacts', {
	extend : 'Ext.window.Window',
	alias : 'widget.editanencycontacts',
	title : '<span class="commoncss">联系人信息</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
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
				name : 'cont_code',
				value : '-1'
			}, {
				xtype : 'textfield',
				name : 'cont_name',
				fieldLabel : '名称',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'radiogroup',
				fieldLabel : '等级',
				vertical: false,
			    items: [
			        {
			            boxLabel: "VIP",
			            name: "cont_level",
			            inputValue: "1"
			        },{
			            boxLabel: "重要",
			            name: "cont_level",
			            inputValue: "2"
			        },{
			            boxLabel: "一般",
			            name: "cont_level",
			            inputValue: "3"
			        }
			    ]
			},{
				xtype : 'textfield',
				allowBlank : true,
				blankText : '不能为空！',
				fieldLabel : '拼音编码',
				name : 'py_code'
			}, {
			    xtype: "radiogroup",
			    fieldLabel: "性别",
			    vertical: false,
			    items: [
			        {
			            boxLabel: "男",
			            name: "cont_gender",
			            inputValue: "1"
			        },
			        {
			            boxLabel: "女",
			            name: "cont_gender",
			            inputValue: "0"
			        }
			    ]
			}, {
				xtype : 'textfield',
				name : 'cont_company',
				fieldLabel : '工作单位',
				allowBlank : true
			}, {
				xtype : 'textfield',
				name : 'cont_postion',
				fieldLabel : '职位',
				allowBlank : true
			}, {
				xtype : 'textareafield',
				name : 'cont_phone',
				fieldLabel : '联系电话列表',
				allowBlank : true
			}, {
				xtype : 'textfield',
				name : 'cont_email',
				fieldLabel : '邮箱',
				allowBlank : true
			}, {
				xtype : 'textfield',
				name : 'cont_address',
				fieldLabel : '地址',
				allowBlank : true
			}, {
				xtype : 'textfield',
				name : 'cont_others',
				fieldLabel : '其他联系方式',
				allowBlank : true
			}, {
				xtype : 'selector',
				name : 'agencyref',
				fieldLabel : '所属医院',
				hiddenName : 'agencyidref',
				store : Ext.create('XYDYOA.store.AgencyFilterData'),
				allowBlank : false,
				blankText : '不能为空！'
				
//				xtype : 'combo',
//				name : 'agencyidref',
//				fieldLabel : '所属医院',
//				editable : false,
//				store : Ext.create('XYDYOA.store.DictAgency'),
//				displayField : 'agency_name',
//				valueField : 'agency_code',
//				queryMode : 'local',
//				allowBlank : false,
//				blankText : '该项为必填项'
			}, {
				xtype : 'hiddenfield',
				name : 'status',
				value : '1'
//				xtype : 'combo',
//				name : 'status',
//				fieldLabel : '状态',
//				store : 'Public',
//				valueField : 'code',
//				displayField : 'name',
//				value : '0',
//				queryMode : 'local',
//				editable : false
			} ]
		} ], this.buttons = [ {
			text : '保存',
			action : 'saveContactDict'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});