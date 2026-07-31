Ext.define('XYDYOA.controller.xydy_0206',{
	extend : 'Ext.app.Controller',
	views : [ 'approve.EmployeeBusinessTrip' ],
	store : ['DictCOvertimeType'],
	requires: [
               'XYDYOA.store.ProjectData',
               'XYDYOA.store.DictSubDept',
               'XYDYOA.store.DeptData'
           ],
	refs : [ {
		ref : "employeeBusinessTrip",
		selector : "employeebusinesstrip"
	} ],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('employeebusinesstrip'));

//		me.getEmployeeBusinessTrip().on('beforerender', me.deploy,me);
		me.getEmployeeBusinessTrip().down('button[action=save]').on('click', me.applyLeave, me);
//		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').on('blur', me.leaveDays, me);
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_bdate]').on('select',me.changeBdate,me);
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').on('select',me.changeEdate,me);
		me.getEmployeeBusinessTrip().down('textareafield[name=trip_reason]').on('render', me.getFocus, me);
		
		me.getEmployeeBusinessTrip().down('combo[name=deptname]').on('change',me.changedept,me);
		me.getEmployeeBusinessTrip().down('combo[name=deptname]').on('afterrender',me.changedept,me);
		this.control({});
	},
	/*
	leaveDays : function() {
		var me = this;
		var edate = Ext.util.Format.date(me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]')
				.getValue(), 'Y-m-d');
		var bdate = Ext.util.Format.date(me.getEmployeeOvertime().down('datetimefield[name=overtime_bdate]')
				.getValue(), 'Y-m-d');
		var end = new Date(edate);
		var start = new Date(bdate);
		var result = Math.round((end.getTime() - start
				.getTime()) / (86400000));
		if (edate == "" || bdate == ""){
			result = "1";
		}
		me.getEmployeeOvertime().down('textfield[name=overtime_days]').setValue(result);
	},*/
	deploy : function() {
		Ext.Ajax.request( {
			url : 'jbpmbusinesstrip/businesstripdeploy.action'
		});
	},
	applyLeave : function(button) {
		var me = this, form = button.up('form');
		var data = form.getValues();
		var deptname = me.getEmployeeBusinessTrip().down('combo[name=deptname]').rawValue
		var Triptype = me.getEmployeeBusinessTrip().down('selector[name=trip_prj_name]').rawValue;
		var subdeptname = me.getEmployeeBusinessTrip().down('combo[name=sub_dept]').rawValue
		delete data['deptname'];
		delete data['sub_dept'];
		delete data['trip_prj_name'];
		var jsonData = Ext.JSON.encode(data);
		form
				.submit( {
					clientValidation : true,
					url : 'jbpmbusinesstrip/submit.action',
					params : {
						userId : Ext.util.Cookies.get('empSn'),
//						deptname : Ext.util.Cookies.get('deptName'),
						role : Ext.util.Cookies.get('empName'),
						jsonString : jsonData,
						DeptName : deptname,
						Triptype : Triptype,
						SubDeptName : subdeptname
					},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>申请成功</span>";
						sysTipsManage.oaStatusInfo(sign, Ext.getCmp('sys-main-status-bar'));
						me.getEmployeeBusinessTrip().down('button[action=save]').setVisible(false);
						me.getEmployeeBusinessTrip().down('button[action=cancel]').setVisible(false);
						me.getEmployeeBusinessTrip().down('datetimefield[name=trip_bdate]').setReadOnly(true);
						me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').setReadOnly(true);
						me.getEmployeeBusinessTrip().down('numberfield[name=plan_days]').setReadOnly(true);
						me.getEmployeeBusinessTrip().down('selector[name=trip_prj_name]').setReadOnly(true);
						me.getEmployeeBusinessTrip().down('textfield[name=trip_place]').setReadOnly(true);
						me.getEmployeeBusinessTrip().down('textarea[name=trip_reason]').setReadOnly(true);
					},
					failure : function(form, action) {
						if (action.failureType == 'server') {
							Ext.Msg.alert('提示', '申请失败,服务器端错误');
						}
						if (action.failureType == 'connect') {
							Ext.Msg.alert('连接错误', '指定路径连接错误!');
						}
						if (action.failureType == 'client') {
							Ext.Msg.alert('提示', '数据错误，非法提交');
						}
					}
				});
	},
	changeBdate:function(){
		var me = this;
		var start = me.getEmployeeBusinessTrip().down('datetimefield[name=trip_bdate]').getValue();
//		start.setHours(9);
		//起始时间为9点
//		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_bdate]').setValue(start);
		var MonthNextFirstDay = new Date(start.getFullYear(),start.getMonth()+1,1);
		var end = new Date(MonthNextFirstDay-86400000);
//		end.setHours(18);
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').setMinValue(start);
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').setMaxValue(end);
		
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').setValue(start);
	},
	
	changeEdate:function(){
		var me = this;
		var date = me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').getValue();
//		date.setHours(18);
		me.getEmployeeBusinessTrip().down('datetimefield[name=trip_edate]').setValue(date);
	},
	getFocus:function(){
		var me = this;
		me.getEmployeeBusinessTrip().down('textarea[name=trip_reason]').focus(true,true);
	},
	changedept:function(combo, nv,ov, eOpts) {
		if (nv != ov) {
			var cityCombo = combo.up('form').getForm().findField('sub_dept');
			cityCombo.clearValue();

			var cityStore = cityCombo.getStore();
			var proviceCode =combo.getValue();
			cityStore.on('load',function(store, operation, eOpts){
				store.filterBy(function(record) {
					return record.get('dept_code') == proviceCode;
				});
			});
			cityStore.load();
		}
	}
});
