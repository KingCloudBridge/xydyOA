/**
 * 项目进度明细发送消息时间表视图
 * @author Pumbaa
 * @2015-9-29 11:35:12
 */
Ext.define('XYDYOA.view.market.EditProjectRecordMessageSchedule', {
	extend : 'Ext.window.Window',
	alias : 'widget.editprojectrecordmessageschedule',
	title : '<span class="commoncss">消息发送设置</span>',
	layout : 'fit',
	width : 380,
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
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [ {
				xtype : 'numberfield',
				name : 'message_frequency',
				fieldLabel : '发送频率',
				width : 150,
				minValue : 0,
				editable : false,
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype: 'radiogroup',
			    fieldLabel: '时间单位',
			    vertical: true,
			    items: [{
			            boxLabel: "*10分",
			            name: "unit",
			            inputValue: "1",
			            checked: true
			        },{
			            boxLabel: "小时",
			            name: "unit",
			            inputValue: "6"
			        },{
			            boxLabel: "天",
			            name: "unit",
			            inputValue: "144"
			        }]
			}, {
				xtype: 'displayfield',
		        value: '<font style="margin-left:90px;color:#99bce8">最短间隔10分钟，0为不发送</font>'
			}, {
				xtype: 'displayfield',
		        fieldLabel: '最后一次消息发送时间',
		        name: 'last_message_time'
			}, {
				xtype: 'hiddenfield',
		        name: 'record_id'
			}, {
				xtype: 'hiddenfield',
		        name: 'prj_code'
			} ]
		} ],
		this.buttons = [ {
			text : '确定并开始发送',
			action : 'send'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});