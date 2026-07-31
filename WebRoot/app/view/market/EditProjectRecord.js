/**
 * 项目进度明细视图
 * @author Pumbaa
 * @2015-6-16 14:23:44
 */
Ext.define('XYDYOA.view.market.EditProjectRecord', {
	extend : 'Ext.window.Window',
	alias : 'widget.editprojectrecord',
	title : '<span class="commoncss">项目进度明细信息</span>',
	layout : 'fit',
	width : 600,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 550
			},
			bodyPadding : 5,
			maxHeight : 600,
			autoScroll : true,
			frame : true,
			items : [ {
				xtype: 'displayfield',
		        fieldLabel: '项目名称',
		        name: 'prj_code_ref',
		        value: '-1'
			}, {
				xtype : 'selector',
				fieldLabel : '事件类型',
				gridTitle : '事件类型列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'event_type_ref',
				hiddenName : 'event_type',
				store : Ext.create('XYDYOA.store.EventData'),
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'fieldcontainer',
				fieldLabel : '事件数据',
				name : 'eventdatafc',
				items : []
			}, {
				xtype : 'selector',
				fieldLabel : '添加参与人员',
				gridTitle : '人员列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'emp_name',
				hiddenName : 'emp_code',
				store : Ext.create('XYDYOA.store.EmployeeData')
			}, {
				xtype : 'hiddenfield',
				name : 'wechat_no'
			},{
				xtype : 'textareafield',
				name : 'group_member_info',
				fieldLabel : '参与人员',
				height : 100,
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'textareafield',
				name : 'record_content',
				fieldLabel : '记录内容',
				height : 200,
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'checkbox',
				name : 'isNotify',
				fieldLabel : '通知参与人员',
				boxLabel : '（勾选后在保存时将会发送微信消息给列表中所有人，只能发送自己创建的记录）'
			}, {
				xtype : 'hiddenfield',
				name : 'prj_code',
		        value: '-1'
			},{
				xtype : 'hiddenfield',
				name : 'record_id',
				value : '-1'
			}, {
				xtype : 'hiddenfield',
				name : 'record_time',
				value : Ext.Date.format(new Date(), 'Y-m-d H:i:s')
			}, {
				xtype : 'hiddenfield',
				name : 'record_emp',
				value : Ext.util.Cookies.get('empSn')
			},{
				xtype : 'hiddenfield',
				name : 'status',
				value : '1'
			}, {
				xtype : 'hiddenfield',
				name : 'event_data'
			}, {
				xtype : 'hiddenfield',
				name : 'last_message_time'
			}, {
				xtype : 'hiddenfield',
				name : 'message_frequency',
				value : 0
			}, {
				xtype : 'hiddenfield',
				name : 'frequency_flag',
				value : 0
			}, {
				xtype : 'hiddenfield',
				name : 'message_status',
				value : '0'
			} ]
		} ],
		this.buttons = [ {
			text : '<--',
			action : 'previous',
			para : '-1'
		}, {
			text : '-->',
			action : 'next',
			para : '+1'
		}, {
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