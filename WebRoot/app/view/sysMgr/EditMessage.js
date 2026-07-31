/**
 * 新建消息视图
 * @author Pumbaa
 * @2015年10月16日15:17:38
 */
Ext.define('XYDYOA.view.sysMgr.EditMessage', {
	extend : 'Ext.window.Window',
	alias : 'widget.editmessage',
	title : '<span class="commoncss">新建消息</span>',
	layout : 'fit',
	width : 800,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 40,
				msgTarget : 'side'
			},
			bodyPadding : 10,
			frame : true,
			layout : 'column',
			items : [ {
				xtype : 'textareafield',
				name : 'receive_emp',
				fieldLabel : '接收者',
				width : 250,
				height : 480,
				allowBlank : false,
				blankText : '不能为空！',
				readOnly : true
			}, {
				xtype : 'textareafield',
				name : 'message_content',
				fieldLabel : '内容',
				width : 500,
				height : 480,
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'datetimefield',
				name : 'send_time',
				fieldLabel : '计划',
				width : 250,
				height : 35,
				editable : false,
				format : 'Y-m-d H:i:s',
				minValue : new Date()
			}, {
				xtype: 'displayfield',
		        value: '<font style="margin-left:40px;color:#99bce8">保持空为立即发送</font>'
			},{
				xtype : 'hiddenfield',
				name : 'wechat_no'
			}, {
				xtype : 'hiddenfield',
				name : 'message_id',
		        value: '-1'
			}, {
				xtype : 'hiddenfield',
				name : 'send_emp',
				value : Ext.util.Cookies.get('empSn')
			}, {
				xtype : 'hiddenfield',
				name : 'message_type',
				value : '2'
			},{
				xtype : 'hiddenfield',
				name : 'status',
				value : '0'
			} ]
		} ],
		this.buttons = [ {
			text : '选择接收者',
			action : 'choose'
		}, {
			text : '发送',
			action : 'send'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});