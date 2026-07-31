/**
 * 医疗机构字典编辑视图
 * aaron
 */
Ext.define('XYDYOA.view.dict.EditDictAgency',{
	extend: 'Ext.window.Window',
	alias: 'widget.editdictagency',
	title: '<span class="commoncss">机构信息</span>',
	layout: 'fit',
	width: 800,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
//	animateTarget: Ext.getBody(),
	saveOrUpdate:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:80,
				msgTaret: 'side',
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
				allowBlank : false,
				fieldLabel: '机构名称',
				blankText : '机构名称不能为空！',
				maxLength: 100,
				maxLengthText: '机构名称长度不能超过100位',
				name: 'agency_name'
			},{
				xtype: 'textfield',
				fieldLabel: '别名',
				maxLength: 100,
				maxLengthText: '别名长度不能超过100位',
				name: 'agency_alias'
			},{
				xtype : 'textarea',
				grow: true,
				fieldLabel: '公司地址',
				allowBlank : false,
				blankText : '地址不能为空',
				name: 'agency_address'
			},{
				xtype : 'textarea',
				grow: true,
				fieldLabel: '货运地址',
				name: 'express_address'
			},{
				xtype: 'textfield',
				fieldLabel: '发票名称',
				name: 'bill_name'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '发票类型',
			    vertical: false,
			    items: [{
			            boxLabel: "普票",
			            name: "bill_type",
			            checked: true,
			            inputValue: "0"
			        },{
			            boxLabel: "专票",
			            name: "bill_type",
			            inputValue: "1"
			        }]
			},{
				xtype: 'textfield',
				fieldLabel: '联系人',
				name: 'relationship'
			},{
				xtype: 'textfield',
				fieldLabel: '电话',
				name: 'phone'
			},{
				xtype: 'textfield',
				fieldLabel: '银行名称',
				name: 'bank'
			},{
				xtype: 'textfield',
				fieldLabel: '账号',
				name: 'account'
			},{
				xtype: 'textfield',
				fieldLabel: '税号',
				name: 'fax'
			},{
				xtype : 'combo',
				fieldLabel: '省',
				name: 'agency_province',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCProvince'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : false,
				blankText : '该项为必填项'
			},{
				xtype : 'combo',
				fieldLabel: '市',
				name: 'agency_city',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCCity'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : false,
				blankText : '该项为必填项'
			}
			/*,{
				xtype: 'textareafield',
				fieldLabel: '简介',
				maxLength: 800,
				maxLengthText: '简介长度不能超过800位',
				name: 'agency_info'
			}*/
			,{
				xtype: 'textfield',
				fieldLabel: '邮编',
				regex:  /^[0-9]{6}$/,
				regexText: "不符合邮编规范",
				name: 'agency_zip_code'
			},{
				xtype: 'textfield',
				fieldLabel: '网址',
				maxLengthText: '网址过长,请修改',
				maxLength: 100,
				value: 'http://',
				name: 'agency_url'
			},{
				xtype: 'textfield',
				fieldLabel: '微信号',
				maxLength: 100,
				maxLengthText: '微信号过长，请重新输入',
				name: 'official_accounts'
			},{
				xtype: 'combo',
				name: 'agency_type',
				fieldLabel: '类型',
				minChars: 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : new Ext.data.SimpleStore(
				{
					fields : ['code','name'],
					data : [ [ '0', '其它' ], [ '1', '代理商' ],[ '2', '医疗机构' ],[ '3', '供货商' ] ]
				}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
				typeAhead : true,
				value : '2',
				queryMode : 'local'
			},{
				xtype: 'textfield',
				fieldLabel: '拼音编码',
				regex:/^[a-zA-Z0-9]+$/,
				regexText: '请输入英文字母',
				maxLengthText: '输入值只能为英文字母',
				name: 'py_code'
			},{
				xtype : 'textarea',
				grow: true,
				name : 'memo',
				fieldLabel : '备注'
			},{
				xtype : 'hiddenfield',
				name: 'agency_code',
				value : '-1'
			},{
				xtype : 'displayfield',
				name : 'nameMsg',
				colspan : 2,
				width : null,
				fieldStyle : 'padding-left:110px;color:red;font-size:11px;',
				value : ''
			}]
		}],
		this.buttons = [{
			text : '<--',
			action : 'previous',
			para : '-1'
		}, {
			text : '-->',
			action : 'next',
			para : '+1'
		}, {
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