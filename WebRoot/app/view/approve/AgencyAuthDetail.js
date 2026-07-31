Ext.define('XYDYOA.view.approve.AgencyAuthDetail', {
	extend : 'Ext.form.Panel',
	alias : 'widget.agencyauthdetail',
	title : '<span class="commoncss">任务明细</span>',
	width : '40%',
	height : '50%',
	region : 'east',
//	frame : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'hiddenfield',
			fieldLabel : 'taskid',
			name : 'id'
		}, {
			xtype : 'textfield',
			// value : Ext.util.Cookies.get('empName'),
			fieldLabel : '申请人',
			name : 'owner'
		}, {
			xtype : 'datefield',
			name : 'leave_bdate',
			fieldLabel : '请假开始日期',
			format : 'Y-m-d'
		},{
			xtype : 'datefield',
			name : 'leave_edate',
			fieldLabel : '请假结束日期',
			format : 'Y-m-d'
		},{
			xtype : 'textfield',
			fieldLabel : '请假天数',
			name : 'leave_days'
		}, {
			xtype : 'combo',
			fieldLabel: '请假类型',
			name: 'leave_type',
			editable : false,
			store : Ext.create('XYDYOA.store.DictCLeaveType'),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			 readOnly:true
		}, {
			xtype : 'textarea',
			fieldLabel : '原因',
			name : 'reason'
		}, {
			xtype : 'hiddenfield',
			fieldLabel : '审批人',
			name : 'name'
		},{
			xtype : 'hiddenfield',
			allowBlank : false,
			readOnly : true,
			value : Ext.util.Cookies.get('empSn'),
			fieldLabel : 'emp_code',
			name : 'emp_code'
		},{
			xtype : 'hiddenfield',
			name : 'request_date',
			fieldLabel : 'request_date',
			editable : false,
		},{
			xtype : 'hiddenfield',
			fieldLabel : 'form',
			name : 'form'
		}/*,{
			xtype : 'datefield',
			name : 'approve_date',
			fieldLabel : 'approve_date',
			format : 'YY-mm-dd HH:ii:ss',
			value : new Date(),
			editable : false,
			hidden:true
		}*/], 
		this.buttons = [ {
			text : '批准',
			action : 'accept'
		}, {
			text : '驳回',
			action : 'reject'
		}];

		this.callParent(arguments);
	}
});