Ext.define('XYDYOA.view.approve.EmployeeLeave', {
	extend : 'Ext.form.Panel',
	alias : 'widget.employeeleave',
	title : '<span class="commoncss">员工请假</span>',
	region : 'center',
	columnLines : true,
	frame : true,
	//内容居中
	layout: {
        align: 'middle',
        pack: 'center',
        type: 'hbox'

	},
	//按钮居中
	buttonAlign: 'center',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [ {
				xtype : 'hiddenfield',
				readOnly : true,
				value : Ext.util.Cookies.get('empSn'),
				fieldLabel : 'emp_code',
				name : 'emp_code'
			}, {
				xtype : 'datefield',
				name : 'request_date',
				fieldLabel : 'request_date',
				format : 'Y-m-d H:i:s',
				value : new Date(),
				hidden : true
			}, {
				xtype : 'textfield',
				readOnly : true,
				value : Ext.util.Cookies.get('empName'),
				fieldLabel : '申请人',
				name : 'approve_emp'
			}, {
				xtype : 'textfield',
				readOnly : true,
				value : Ext.util.Cookies.get('deptName'),
				fieldLabel : '部门',
				name : 'deptname'
			}, {
				xtype : 'datetimefield',
				name : 'leave_bdate',
				fieldLabel : '请假起始日期',
				format : 'Y-m-d H:i:s',
//				disabledDays:  [0, 6],
				minValue : new Date(GetDateStr(1)),
				value : new Date(GetDateStr(1)),
				allowBlank : false,
				blankText : '请假起始日期不能为空！'
			}, {
				xtype : 'datetimefield',
				name : 'leave_edate',
				fieldLabel : '请假结束日期',
				format : 'Y-m-d H:i:s',
				minValue : new Date(),
				value : new Date(GetDateStrEdate(2)),
				allowBlank : false,
				blankText : '请假结束日期不能为空！'
			}, {
				xtype : 'textfield',
				fieldLabel : '请假天数(半天用0.5表示)',
				name : 'leave_days',
				value : "1",
				allowBlank : false,
				blankText : '请假天数不能为空！'
			}, {
				xtype : 'combo',
				fieldLabel: '请假类型',
				name: 'leave_type',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCLeaveType'),
				displayField : 'name',
				valueField : 'code',
				value : '01',
				queryMode : 'local',
				allowBlank : false,
				blankText : '该项为必填项'
			}, {
				xtype : 'textarea',
				fieldLabel : '原因',
				name : 'reason',
				allowBlank : false,
				blankText : '原因不能为空！'
			} /*
				 * , { xtype : 'textfield', allowBlank : false, readOnly : true,
				 * value : Ext.util.Cookies.get('empName'), fieldLabel : '申请人',
				 * name : 'approve_emp' },{ xtype : 'textfield', fieldLabel :
				 * '请假原因', name : 'reason' },{ xtype : 'datefield', name :
				 * 'leave_bdate', fieldLabel : '请假起始日期', format : 'Y-m-d H:i:s',
				 * minValue : new Date(), editable : false }, { xtype :
				 * 'datefield', name : 'leave_edate', fieldLabel : '请假结束日期',
				 * format : 'Y-m-d H:i:s', minValue : new Date(), editable :
				 * false },{ xtype : 'textfield', fieldLabel : '请假天数', //
				 * readOnly : true, name : 'leave_days' }
				 */]
		} ], this.buttons = [ {
			text : '申请',
			action : 'save'
		}, {
			text : '取消',
			action : 'cancel',
			scope : this,
			handler : this.close
		} ];
		this.callParent(arguments);
	}
});


//用于获得昨天前天
function GetDateStr(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate()+AddDayCount);//获取AddDayCount天前的日期
	  dd.setHours(9);
	  dd.setMinutes(0);
	  dd.setSeconds(0);
	  return dd;
}

function GetDateStrEdate(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate()+AddDayCount);//获取AddDayCount天前的日期
	  dd.setHours(18);
	  dd.setMinutes(0);
	  dd.setSeconds(0);
	  return dd;
}
