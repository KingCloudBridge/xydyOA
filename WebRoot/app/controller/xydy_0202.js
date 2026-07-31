Ext
		.define(
				'XYDYOA.controller.xydy_0202',
				{
					extend : 'Ext.app.Controller',
					views : [ 'approve.EmployeeLeave' ],
					store : ['DictCLeaveType'],
					requires: [
				               'XYDYOA.store.DictCLeaveType'
				           ],
					refs : [ {
						ref : "employeeLeave",
						selector : "employeeleave"
					} ],
					init : function(currModulePage) {
						var me = this;
						currModulePage.add(Ext.widget('employeeleave'));

//						 me.getEmployeeLeave().on('beforerender', me.deploy,
//						 me);
						me.getEmployeeLeave().down('button[action=save]').on(
								'click', me.applyLeave, me);
						me.getEmployeeLeave().down('datefield[name=leave_edate]').on('blur', me.leaveDays, me);
						me.getEmployeeLeave().down('datefield[name=leave_bdate]').on('select',me.changeBdate,me);
						me.getEmployeeLeave().down('datefield[name=leave_bdate]').on('blur',me.blurBdate,me);
						me.getEmployeeLeave().down('datefield[name=leave_edate]').on('select',me.changeEdate,me);
						me.getEmployeeLeave().down('textareafield[name=reason]').on('render', me.getFocus, me);
						this.control({});
					},
					leaveDays : function() {
						var me = this;
						var edate = Ext.util.Format.date(me.getEmployeeLeave().down('datefield[name=leave_edate]')
								.getValue(), 'Y-m-d');
						var bdate = Ext.util.Format.date(me.getEmployeeLeave().down('datefield[name=leave_bdate]')
								.getValue(), 'Y-m-d');
						var end = new Date(edate.replace(/-/g, "/"));
						var start = new Date(bdate.replace(/-/g, "/"));
						var workDayVal = (end - start)/86400000 + 1;  
						var remainder = workDayVal % 7;
						var divisor = Math.floor(workDayVal / 7);  
						var weekendDay = 2 * divisor; 
						var nextDay = start.getDay();
						for(var tempDay = remainder; tempDay>=1; tempDay--) {  
						    if(tempDay == remainder) {  
						        nextDay = nextDay + 0;  
						    } else if(tempDay != remainder) {  
						        nextDay = nextDay + 1;  
						    }  
						    if(nextDay == 7) {  
						        nextDay = 0;  
						    }  
						    if(nextDay == 0 || nextDay == 6) {  
						        weekendDay = weekendDay + 1;  
						    }  
						}  
						workDayVal = workDayVal - weekendDay;  
						me.getEmployeeLeave().down('textfield[name=leave_days]').setValue(workDayVal);
					},
					deploy : function() {
						Ext.Ajax.request( {
							url : 'jbpm/deploy.action'
						});
					},
					applyLeave : function(button) {
						var me = this, form = button.up('form');
						var data = form.getValues();
						var deptname = Ext.util.Cookies.get('deptName');
						var leavetype = me.getEmployeeLeave().down('combo[name=leave_type]').rawValue
						delete data['deptname'];
						var jsonData = Ext.JSON.encode(data);
						form
								.submit( {
									clientValidation : true,
									url : 'jbpm/submit.action',
									params : {
										userId : Ext.util.Cookies.get('empSn'),
										deptname : Ext.util.Cookies.get('deptName'),
										role : Ext.util.Cookies.get('empName'),
										jsonString : jsonData,
										deptname : deptname,
										leavetypename : leavetype
									},
									method : 'POST',
									waitMsg : '数 据 载 入 中.......',
									successProperty : 'success',
									success : function(form, action) {
										var sign = "<span style='color:green;font-weight:bold;'>申请成功</span>";
										sysTipsManage.oaStatusInfo(sign, Ext
												.getCmp('sys-main-status-bar'));
										me.getEmployeeLeave().down('datefield[name=leave_bdate]').setReadOnly(true);
										me.getEmployeeLeave().down('datefield[name=leave_edate]').setReadOnly(true);
										me.getEmployeeLeave().down('textfield[name=leave_days]').setReadOnly(true);
										me.getEmployeeLeave().down('combo[name=leave_type]').setReadOnly(true);
										me.getEmployeeLeave().down('textarea[name=reason]').setReadOnly(true);
										me.getEmployeeLeave().down('button[action=save]').setVisible(false);
										me.getEmployeeLeave().down('button[action=cancel]').setVisible(false);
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
						var start = me.getEmployeeLeave().down('datefield[name=leave_bdate]').getValue();
						me.getEmployeeLeave().down('datefield[name=leave_edate]').setMinValue(start);
						me.getEmployeeLeave().down('datefield[name=leave_edate]').setValue(start);
						var MonthNextFirstDay = new Date(start.getFullYear(),start.getMonth()+1,1);
						var end = new Date(MonthNextFirstDay-86400000);
						me.getEmployeeLeave().down('datefield[name=leave_edate]').setMaxValue(end);
					},
					blurBdate:function(){
						var start = me.getEmployeeLeave().down('datefield[name=leave_bdate]').getValue();
						start.setHours(9);
						me.getEmployeeLeave().down('datefield[name=leave_bdate]').setValue(start);
					},
					getFocus:function(){
						var me = this;
						me.getEmployeeLeave().down('textarea[name=reason]').focus(true,true);
					},
					changeEdate:function(){
						var me = this;
						var start = me.getEmployeeLeave().down('datefield[name=leave_bdate]').getValue();
						var end = me.getEmployeeLeave().down('datefield[name=leave_edate]').getValue();
						var starty = start.getFullYear();
						var startm = start.getMonth();
						var endy = end.getFullYear();
						var endm = end.getMonth();
						if (starty!=endy||startm!=endm){
							Ext.Msg.alert('提示','请假时间不允许跨月，如跨月，请申请两次！');
							function getCurrentMonthLast(){
								  var date=new Date();
								  var currentMonth=date.getMonth();
								  var nextMonth=++currentMonth;
								  var nextMonthFirstDay=new Date(date.getFullYear(),nextMonth,1);
								  var oneDay=1000*60*60*24;
								  return new Date(nextMonthFirstDay-oneDay);
								 } 
							me.getEmployeeLeave().down('datefield[name=leave_edate]').setValue(getCurrentMonthLast());
						}
					},
//					changeEdate:function(){
//						var me = this;
//						var date = me.getEmployeeBusinessTrip().down('datefield[name=trip_edate]').getValue();
//						date.setHours(18);
//						me.getEmployeeBusinessTrip().down('datefield[name=trip_edate]').setValue(date);
//					}
				});
