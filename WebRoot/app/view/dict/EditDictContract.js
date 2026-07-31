/**
 * 合同字典编辑视图
 * @author Pumbaa
 * 2015-5-19 10:38:25
 */
Ext.define('XYDYOA.view.dict.EditDictContract', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictcontract',
	title : '<span class="commoncss">合同信息</span>',
	layout : 'fit',
	width : 350,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	titleCollapse : true,
	border : true,
	maximizable : false,
	closable : true,
	//animateTarget : Ext.getBody(),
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
				name : 'contract_code'
			},{
				xtype : 'combo',
				name : 'contract_type',
				fieldLabel : '合同类型',
				minChars : 6,
				queryDelay : 300,
				triggerAction : 'all',
				store : 'DictContractType',
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
				typeAhead : true,
				value : '0',
				queryMode : 'local'
			},{
				xtype : 'textareafield',
				name : 'contract_content',
				fieldLabel : '内容',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				name : 'sign_emp_name',
				fieldLabel : '签订人',
				hiddenName : 'sign_emp',
				store : Ext.create('XYDYOA.store.EmployeeData')
			}, {
				xtype : 'datefield',
				name : 'sign_date',
				fieldLabel : '签订日期',
				allowBlank : false,
				blankText : '不能为空！',
				format : 'Y-m-d H:i:s',
				maxValue: new Date(),
				editable : false
			}, {
				xtype : 'selector',
				name : 'contract_custom_name',
				fieldLabel : '最终客户',
				hiddenName : 'contract_custom',
				store : Ext.create('XYDYOA.store.AgencyData')
			},{
				xtype : 'selector',
				name : 'contract_pay_name',
				fieldLabel : '甲方',
				hiddenName : 'contract_pay',
				store : Ext.create('XYDYOA.store.AgencyData')
			}, {
				xtype : 'numberfield',
				name : 'contract_amt',
				fieldLabel : '价格',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'selector',
				name : 'contact_name1',
				fieldLabel : '第一联系人',
				hiddenName : 'contact_code1',
				store : Ext.create('XYDYOA.store.ContactsData')
			}, {
				xtype : 'selector',
				name : 'contact_name2',
				fieldLabel : '第二联系人',
				hiddenName : 'contact_code2',
				store : Ext.create('XYDYOA.store.ContactsData')
			},{
				xtype : 'textareafield',
				name : 'memo',
				fieldLabel : '备注',
				allowBlank : false,
				blankText : '不能为空！',
				value : '无'
			}, {
				xtype : 'hiddenfield',
				name : 'create_date'
			}]
		}], 
		this.buttons = [ {
			text : '保存',
			action : 'save'
		},{
			text : '取消',
			scope : this,
			handler : this.close
		}];
		this.callParent(arguments);
	}
});