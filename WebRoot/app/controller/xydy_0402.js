Ext.define('XYDYOA.controller.xydy_0402', {
	extend: 'Ext.app.Controller',
	views: ['financial.EmpAttendance','financial.EmpAttendanceIntro','financial.EmpAttendanceLeaveList','financial.EmpAttendanceOverTimeList','financial.EmpAttendanceEvectionList','financial.EmpAttendanceAnnual'],
	stores: ['EmpAttendance','LeaveDetail','OverTimeDetail','BusinessTripDetail'],
	models: ['Attendance','LeaveDetail','OverTimeDetail','BusinessTripDetail'],
	refs: [{
		ref: "empAttendance",
		selector: "empattendance"
	},{
		ref: "empAttendanceIntro",
		selector: "empattendanceintro"
	},{
		ref: "empAttendanceAnnual",
		selector: "empattendanceannual"
	},{
		ref: "empAttendanceLeaveList",
		selector: "empattendanceleavelist"
	},{
		ref: "empAttendanceOverTimeList",
		selector: "empattendanceovertimelist"
	},{
		ref: "empAttendanceEvectionList",
		selector: "empattendanceevectionlist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('empattendance'));
		me.getEmpAttendance().down('button[action=refresh]').on('click',me.refresh,me);
		me.getEmpAttendance().down('datefield[name=kq_start]').on('change',me.query,me);
		me.getEmpAttendance().down('datefield[name=kq_end]').on('change',me.query,me);
		
		this.control({});
		me.getEmpAttendanceStore().on('beforeload', function (store, options) {
			emp_date = me.getEmpAttendance().down('datefield[name=kq_start]').getRawValue();
			emp_date_end = me.getEmpAttendance().down('datefield[name=kq_end]').getRawValue();
			emp_name_code = me.getEmpAttendance().down('displayfield[name=emp_code]').getValue();
			var new_params = {emp_name_code:emp_name_code,emp_date:emp_date,emp_date_end:emp_date_end};
	        Ext.apply(store.proxy.extraParams, new_params);
		});
		me.getLeaveDetailStore().on('beforeload', function (store, options) {
			emp_date = me.getEmpAttendance().down('datefield[name=kq_start]').getRawValue();
			emp_date_end = me.getEmpAttendance().down('datefield[name=kq_end]').getRawValue();
			emp_name_code = me.getEmpAttendance().down('displayfield[name=emp_code]').getValue();
			var new_params = {emp_name_code:emp_name_code,emp_date:emp_date,emp_date_end:emp_date_end};
	        Ext.apply(store.proxy.extraParams, new_params);
		});
		me.getOverTimeDetailStore().on('beforeload', function (store, options) {
			emp_date = me.getEmpAttendance().down('datefield[name=kq_start]').getRawValue();
			emp_date_end = me.getEmpAttendance().down('datefield[name=kq_end]').getRawValue();
			emp_name_code = me.getEmpAttendance().down('displayfield[name=emp_code]').getValue();
			var new_params = {emp_name_code:emp_name_code,emp_date:emp_date,emp_date_end:emp_date_end};
	        Ext.apply(store.proxy.extraParams, new_params);
		});
		me.getBusinessTripDetailStore().on('beforeload', function (store, options) {
			emp_date = me.getEmpAttendance().down('datefield[name=kq_start]').getRawValue();
			emp_date_end = me.getEmpAttendance().down('datefield[name=kq_end]').getRawValue();
			emp_name_code = me.getEmpAttendance().down('displayfield[name=emp_code]').getValue();
			var new_params = {emp_name_code:emp_name_code,emp_date:emp_date,emp_date_end:emp_date_end};
	        Ext.apply(store.proxy.extraParams, new_params);
		});
		me.getEmpAttendanceStore().on('refresh', function (store, options) {
			me.getEmpAttendance().down('form').loadRecord(me.getEmpAttendanceStore().data.items[0]);
//			me.getEmpAttendanceOverTime().down('form').loadRecord(me.getEmpAttendanceStore().data.items[0]);
//			me.getEmpAttendanceEvection().down('form').loadRecord(me.getEmpAttendanceStore().data.items[0]);
//			me.getEmpAttendanceAnnual().down('form').loadRecord(me.getEmpAttendanceStore().data.items[0]);
		});
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.query(button);
	    
	},
	//按月份查询员工考勤
	query: function(button) {
		var me = this;
		var start = me.getEmpAttendance().down('datefield[name=kq_start]').getValue();
		var end = me.getEmpAttendance().down('datefield[name=kq_end]').getValue();
		if (start-end<=0){
			me.getEmpAttendanceStore().currentPage=1;
			me.getEmpAttendanceStore().load();
			me.getLeaveDetailStore().load();
			me.getOverTimeDetailStore().load();
			me.getBusinessTripDetailStore().load();
		} else {
			Ext.Msg.alert('提示','查询开始时间应小于结束时间')
		}
	}
})