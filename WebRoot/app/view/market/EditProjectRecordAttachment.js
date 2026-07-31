/**
 * 项目进度明细附件编辑视图
 * @author Pumbaa
 * @2015-6-18 10:30:32
 */
Ext.define('XYDYOA.view.market.EditProjectRecordAttachment', {
	extend : 'Ext.window.Window',
	alias : 'widget.editprojectrecordattachment',
	title : '<span class="commoncss">上传项目进度明细附件</span>',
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
				xtype : 'textfield',
				name : 'attach_title',
				fieldLabel : '标题',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'filefield',
				name : 'attachment',
				fieldLabel : '附件',
				buttonText : '浏览',
				emptyText: '请选择文件…',
				allowBlank : false,
				blankText : '不能为空！',
				maxLength : '5242880'
			}, {
				xtype : 'hiddenfield',
				name : 'record_id',
				value : '-1'
			}, {
				xtype : 'hiddenfield',
				name : 'file_name'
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