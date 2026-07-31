/**
 * 合同附件字典编辑视图
 * @author Pumbaa
 * @2015-6-3 10:39:06
 */
Ext.define('XYDYOA.view.dict.EditDictContractAttachment', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictcontractattachment',
	title : '<span class="commoncss">上传合同附件</span>',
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
				name : 'contract_code',
				value : '-1'
			}, {
				xtype : 'textfield',
				name : 'contract_title',
				fieldLabel : '标题',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'filefield',
				name : 'img',
				fieldLabel : '附件',
				buttonText : '浏览',
				emptyText: '请选择文件…',
				allowBlank : false,
				blankText : '不能为空！',
				maxLength : '5242880'
			}, {
				xtype : 'hiddenfield',
				name : 'file_name'
			}, {
				xtype : 'hiddenfield',
				name : 'create_emp',
				value : Ext.util.Cookies.get('empSn')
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