/**
 * 合同付款备注视图
 * 
 * @author Bridge
 * @2015-10-30 14:23:44
 */
Ext.define('XYDYOA.view.approve.ContractPayRecord', {
	extend : 'Ext.window.Window',
	alias : 'widget.contractpayrecord',
	title : '<span class="commoncss">合同付款备注</span>',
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
		this.items = [{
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
			name : 'contract_code'
		},{
			xtype : 'hiddenfield',
			name : 'task_item_id'
		},{
			xtype: 'displayfield',
	        fieldLabel: '合同名称',
	        name: 'contract_name',
	        value: '-1'
		},{
			xtype : 'hiddenfield',
			name : 'pay_id'
		},{
			xtype : 'datetimefield',
			name : 'pay_date',
			fieldLabel : '付款日期',
			format : 'Y-m-d H:i:s',
			value : new Date()
		},{
			xtype : 'textfield',
			name : 'pay_amount',
			fieldLabel : '付款金额',
			regex : /^[0-9]*$/,
			regexText : '请输入数字'
		},{
			xtype : 'textfield',
			name : 'pay_rate',
			fieldLabel : '付款比例(小数)',
			regex : /^([01](\.0+)?|0\.[0-9]+)$/,
			regexText : '请输入正确比例'
		},{
			xtype : 'textareafield',
			name : 'pay_desc',
			fieldLabel : '款项备注',
			height : 200,
			allowBlank : false,
			blankText : '不能为空！',
			value : ''
		},{
			xtype : 'selector',
			fieldLabel : '添加通知人员',
			gridTitle : '人员列表',
			gridWidth : 250,
			gridHeight : 300,
			name : 'emp_name',
			hiddenName : 'emp_code',
			store : Ext.create('XYDYOA.store.EmployeeData')
		}, {
			xtype : 'textareafield',
			name : 'group_member_info',
			fieldLabel : '通知人员',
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
			value : '首付款已到账'
		}, {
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
		}]
		}], this.buttons = [{
			text : '导入通知内容',
			action : 'import'
		},{
			text : '提交',
			action : 'save'
		},{
			text : '取消',
			scope : this,
			handler : this.close
		}];

		this.callParent(arguments);
	}
});
