/**
 * 发送首付款催收通知
 * @author Bridge
 * @2015-10-28 14:23:44
 */
Ext.define('XYDYOA.view.approve.ProjectExecutionNotice', {
	extend : 'Ext.window.Window',
	alias : 'widget.projectexecutionnotice',
	title : '<span class="commoncss">项目负责人通知</span>',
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
	contractcode : '',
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
			items : [{
				xtype : 'hiddenfield',
				name : 'prj_code'
			},{
				xtype : 'hiddenfield',
				name : 'task_item_id'
			},{
				xtype: 'displayfield',
		        fieldLabel: '合同名称',
		        name: 'contract_name',
		        value: '-1'
			},{
//				xtype : 'textfield',
//				name : 'record_source',
//				fieldLabel : '记录来源',
//				allowBlank : false,
//				blankText : '不能为空！'
//			}, {
//				xtype : 'datefield',
//				name : 'event_time',
//				fieldLabel : '事件时间',
//				allowBlank : false,
//				blankText : '不能为空！',
//				format : 'Y-m-d H:i:s'
//			}, {
//				xtype : 'textareafield',
//				name : 'event_desc',
//				fieldLabel : '事件描述',
//				allowBlank : false,
//				blankText : '不能为空！'
//			}, {
				xtype : 'selector',
				fieldLabel : '添加参与人员',
				gridTitle : '人员列表',
				gridWidth : 250,
				gridHeight : 300,
				name : 'emp_name',
				hiddenName : 'emp_code',
				store : Ext.create('XYDYOA.store.EmployeeData')
			}, {
				xtype : 'textareafield',
				name : 'group_member_info',
				fieldLabel : '参与人员',
				height : 100,
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'textareafield',
				name : 'record_content',
				fieldLabel : '通知内容',
				height : 200,
				allowBlank : false,
				blankText : '不能为空！',
				value : ''
			}, {
//				xtype : 'textfield',
//				name : 'task_id',
//				fieldLabel : '任务id',
//				allowBlank : false,
//				blankText : '不能为空！'
//			}, {
//				xtype : 'checkbox',
//				name : 'isNotify',
//				fieldLabel : '通知参与人员',
//				boxLabel : '（勾选后在保存时将会发送微信消息给列表中所有人）'
//			}, {
//				xtype: 'radiogroup',
//			    fieldLabel: '公开此条记录',
//			    vertical: false,
//			    width: 200,
//			    items: [{
//		            boxLabel: "是",
//		            name: "isPublic",
//		            inputValue: "1"
//		        },{
//		            boxLabel: "否",
//		            name: "isPublic",
//		            inputValue: "0",
//		            checked: true
//		        }]
//			}, {
				xtype : 'hiddenfield',
				name : 'occur_time',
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
			text : '通知',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});