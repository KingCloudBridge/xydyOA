Ext.define('XYDYOA.view.approve.EmployeeBusinessTrip', {
	extend : 'Ext.form.Panel',
	alias : 'widget.employeebusinesstrip',
	title : '<span class="commoncss">员工出差审批</span>',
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
				msgTarget : 'side',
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
				xtype : 'combo',
				readOnly : true,
				fieldLabel: '部门',
				name: 'deptname',
				editable : false,
				store : Ext.create('XYDYOA.store.DeptData'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : false,
				value : Ext.util.Cookies.get('deptCode'),
				blankText : '该项为必填项'
//				xtype : 'textfield',
//				readOnly : true,
//				value : Ext.util.Cookies.get('deptName'),
//				fieldLabel : '部门',
//				name : 'deptname'
			}, {
				xtype: 'combo',
				fieldLabel: '子部门',
				name: 'sub_dept',
				editable: false,
				store: Ext.create('XYDYOA.store.DictSubDept'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : false,
				blankText : '该项为必填项'
			}, {
				xtype : 'datetimefield',
				name : 'trip_bdate',
				fieldLabel : '出差起始日期',
				format : 'Y-m-d H:i:s',
				maxValue : new Date(GetDateStr(0)),
				value : new Date(GetDateStr(1)),
				allowBlank : false,
				blankText : '出差起始日期不能为空！'
			}, {
				xtype : 'datetimefield',
				name : 'trip_edate',
				fieldLabel : '出差结束日期',
				format : 'Y-m-d H:i:s',
				maxValue : new Date(),
				value : new Date(GetDateStrEdate(1)),
				allowBlank : false,
				blankText : '出差结束日期不能为空！'
			}, {
				xtype : 'numberfield',
				fieldLabel : '出差天数',
				name : 'plan_days',
				value : "1",
				step: 0.5,
				allowBlank : false,
				blankText : '出差天数不能为空！'
			}, {
				xtype : 'selector',
				allowBlank : false,
				name : 'trip_prj_name',
				fieldLabel : '项目名称',
				hiddenName : 'trip_prj_code',
				store : Ext.create('XYDYOA.store.ProjectData'),
				flex : 1
			}, {
				xtype : 'textfield',
				fieldLabel : '出差地点',
				name : 'trip_place',
				value : "北京",
				allowBlank : false,
				blankText : '出差地点不能为空！'
			}, {
				xtype : 'textarea',
				fieldLabel : '原因',
				name : 'trip_reason',
				allowBlank : false,
				blankText : '原因不能为空！'
			}]
		} ], this.buttons = [ {
			text : '申请',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			action : 'cancel',
			handler : this.close
		} ];
		this.callParent(arguments);
	}
});


//用于获得昨天前天
function GetDateStr(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate()-AddDayCount);//获取AddDayCount天前的日期
//	  dd.setHours(9);
//	  dd.setMinutes(0);
//	  dd.setSeconds(0);
	  return dd;
}

function GetDateStrEdate(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate()-AddDayCount);//获取AddDayCount天前的日期
//	  dd.setHours(18);
//	  dd.setMinutes(0);
//	  dd.setSeconds(0);
	  return dd;
}
