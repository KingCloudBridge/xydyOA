Ext.define('XYDYOA.controller.xydy_0203',{
	extend : 'Ext.app.Controller',
	views : [ 'approve.EmployeeOvertime' ],
	store : ['DictCOvertimeType'],
	requires: [
               'XYDYOA.store.DictCOvertimeType',
               'XYDYOA.store.DictSubDept',
               'XYDYOA.store.DeptData'
           ],
	refs : [ {
		ref : "employeeOvertime",
		selector : "employeeovertime"
	} ],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('employeeovertime'));

//		me.getEmployeeOvertime().on('beforerender', me.deploy,me);
		me.getEmployeeOvertime().down('button[action=save]').on('click', me.applyLeave, me);
//		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').on('blur', me.leaveDays, me);
		me.getEmployeeOvertime().down('datetimefield[name=overtime_bdate]').on('select',me.changeBdate,me);
		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').on('select',me.changeEdate,me);
		me.getEmployeeOvertime().down('textareafield[name=reason]').on('render', me.getFocus, me);
		
		me.getEmployeeOvertime().down('combo[name=deptname]').on('change',me.changedept,me);
		me.getEmployeeOvertime().down('combo[name=deptname]').on('afterrender',me.changedept,me);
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
			url : 'jbpmovertime/overtimedeploy.action'
		});
	},
	applyLeave : function(button) {
		var me = this, form = button.up('form');
		var data = form.getValues();
//		var deptname = Ext.util.Cookies.get('deptName');
		var deptname = me.getEmployeeOvertime().down('combo[name=deptname]').rawValue
		var overtimetype = me.getEmployeeOvertime().down('combo[name=overtime_type]').rawValue
		var subdeptname = me.getEmployeeOvertime().down('combo[name=sub_dept]').rawValue
		delete data['deptname'];
		delete data['sub_dept'];
//		me.getEmployeeOvertime().form.setReadOnly(true);
		var jsonData = Ext.JSON.encode(data);
		form
				.submit( {
					clientValidation : true,
					url : 'jbpmovertime/submit.action',
					params : {
						userId : Ext.util.Cookies.get('empSn'),
//						deptname : Ext.util.Cookies.get('deptName'),
						role : Ext.util.Cookies.get('empName'),
						jsonString : jsonData,
						DeptName : deptname,
						overtimetypename : overtimetype,
						SubDeptName : subdeptname
					},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>申请成功</span>";
						sysTipsManage.oaStatusInfo(sign, Ext.getCmp('sys-main-status-bar'));
						me.getEmployeeOvertime().down('button[action=save]').setVisible(false);
						me.getEmployeeOvertime().down('button[action=cancel]').setVisible(false);
						me.getEmployeeOvertime().down('combo[name=sub_dept]').setReadOnly(true);
						me.getEmployeeOvertime().down('datetimefield[name=overtime_bdate]').setReadOnly(true);
						me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').setReadOnly(true);
						me.getEmployeeOvertime().down('numberfield[name=overtime_days]').setReadOnly(true);
						me.getEmployeeOvertime().down('combo[name=overtime_type]').setReadOnly(true);
						me.getEmployeeOvertime().down('textfield[name=overtime_place]').setReadOnly(true);
						me.getEmployeeOvertime().down('textarea[name=reason]').setReadOnly(true);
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
		var start = me.getEmployeeOvertime().down('datetimefield[name=overtime_bdate]').getValue();
//		start.setHours(9);
		//起始时间为9点
//		me.getEmployeeOvertime().down('datetimefield[name=overtime_bdate]').setValue(start);
		var MonthNextFirstDay = new Date(start.getFullYear(),start.getMonth()+1,1);
		var end = new Date(MonthNextFirstDay-86400000);
		end.setHours(18);
		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').setMinValue(start);
		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').setMaxValue(end);
		
		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').setValue(start);
	},
	
	changeEdate:function(){
		var me = this;
		var date = me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').getValue();
//		date.setHours(18);
		me.getEmployeeOvertime().down('datetimefield[name=overtime_edate]').setValue(date);
	},
	getFocus:function(){
		var me = this;
		me.getEmployeeOvertime().down('textarea[name=reason]').focus(true,true);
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
