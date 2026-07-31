Ext.define(
		'XYDYOA.controller.xydy_0201',
				{
					extend : 'Ext.app.Controller',
					views : [ 'approve.GetTask', 'approve.GetTaskDetail',
							'approve.RejectReason', 'approve.TaskDetail','approve.CassetteOrderDetailView' ],
					stores : [ 'GetTask','CasettleOrderDetailList' ],
					models : [ 'GetTask','CasettleOrderDetailList' ],
					refs : [ {
						ref : "getTask",
						selector : "gettask"
					}, {
						ref : "getTaskDetail",
						selector : "gettaskdetail"
					}, {
						ref : "taskDetail",
						selector : "taskdetail"
					} ],
					init : function(currModulePage) {
						var me = this;
						me.view = Ext.widget('gettaskdetail');
						me.view.down('button[action=accept]').on('click',
								me.accpet, me);
						me.view.down('button[action=reject]').on('click',
								me.reject, me);
						me.view.down('button[action=showcassetteorder]').on('click',
								me.showCassetteOrder, me);
								
						me.rejectview = Ext.widget('rejectreason');
						me.rejectview.down('button[action=save]').on('click',
								me.addRejectReason, me);

						me.addview = Ext.widget('taskdetail');
						
						me.cassetteorderdetailview = Ext.widget('cassetteorderdetailview');

						currModulePage.add(Ext.widget('gettask'), me.view);
						me.getGetTask().on('itemclick', me.processTask, me);
						me.getGetTask().down('button[action=refresh]').on(
								'click', me.refresh, me);

						this.control( {});
						me.getGetTaskStore().on('beforeload',
								function(store, options) {// 运行store前加载用户的职位
									var new_params = {
										userId : Ext.util.Cookies.get('empSn')
									};
									Ext.apply(store.proxy.extraParams,
											new_params);
								});
					},
					refresh : function(button) {
						var me = this;
						me.getGetTaskStore().load();
						me.view.down('button[action=accept]').setVisible(false);
						me.view.down('button[action=reject]').setVisible(false);
					},
					processTask : function(table, td, cellIndex, record, tr,rowIndex, e){
						var me = this, records = me.getGetTask().getSelectionModel().getSelection();
						me.view.down('button[action=accept]').setVisible(true);
						me.view.down('button[action=reject]').setVisible(true);
						var requestdate = records[0].get('createTime');
						var taskid = records[0].get('id');
						var form = records[0].get('form');
						me.view.taskId = taskid;
						me.view.submiturlk = form;
						var executionid = records[0].get('executionId');
						var eventdataString = Ext.JSON.decode(records[0].get('eventData'));
						var eventdataJson;
						var clickurl;
						if (executionid.indexOf("leave") != -1) {
							clickurl = 'jbpm/managerRequest.action';
							Ext.Ajax
									.request( {
										url : clickurl,
										params : {
										taskId : taskid
										},
										callback : function(option, success,
												response) {
											if (success == true) {
												var resObject = Ext.JSON
														.decode(response.responseText
																.trim());
												eventdataString.value[0]=resObject.owner;
												eventdataString.value[1]=resObject.leave_bdate;
												eventdataString.value[2]=resObject.leave_edate;
												eventdataString.value[3]=resObject.leave_days;
												eventdataString.value[4]=resObject.leave_type_name;
												eventdataString.value[5]=resObject.reason;
												eventdataJson = Ext.JSON.encode(eventdataString);
												me.buildEventDataForm(eventdataJson);
											} else {
												alert('办理失败！');
											}
										}
									});
						} else if(executionid.indexOf("agencyauthapprove") != -1){
							clickurl = 'jbpm/clickAgencyAuthTaskAction.action';
							Ext.Ajax
									.request( {
										url : clickurl,
										params : {
											taskId : taskid
										},
										callback : function(option, success,
												response) {
											if (success == true) {
												var resObject = Ext.JSON.decode(response.responseText.trim());
												me.view.reqId = resObject.req_id;
												eventdataString.value[0]=resObject.agency_name;
												eventdataString.value[1]=resObject.prj_name;
												eventdataString.value[2]=resObject.auth_type_name;
												eventdataString.value[3]=resObject.auth_bdate;
												eventdataString.value[4]=resObject.auth_edate;
												eventdataString.value[5]=resObject.auth_content;
												eventdataString.value[6]=resObject.auth_desc;
												eventdataJson = Ext.JSON.encode(eventdataString);
												me.buildEventDataForm(eventdataJson);
											} else {
												alert('办理失败！');
											}
										}
									});
						}else if(executionid.indexOf("casettleorder") != -1){
							me.view.down('button[action=showcassetteorder]').setVisible(true);
							clickurl = 'jbpm/clickCassetteOrderAction.action';
							Ext.Ajax
									.request( {
										url : clickurl,
										params : {
											taskId : taskid
										},
										callback : function(option, success,
												response) {
											if (success == true) {
												var resObject = Ext.JSON.decode(response.responseText.trim());
												me.view.reqId = resObject.req_id;
												eventdataString.value[0]=resObject.hosp_name;
												eventdataString.value[1]=resObject.owner;
												eventdataString.value[2]=resObject.order_date;
												eventdataString.value[3]=resObject.machine_type;
												eventdataString.value[4]=resObject.machine_qty;
												eventdataJson = Ext.JSON.encode(eventdataString);
												me.buildEventDataForm(eventdataJson);
											} else {
												alert('办理失败！');
											}
										}
									});
						}
					},
					// 创建事件数据表单
					buildEventDataForm : function(eventdataString) {
						var me = this;
						var win=me.view;
						var eventdatafc=win.down('fieldcontainer[name=eventdatafc]');
						eventdatafc.removeAll();
						
						if(eventdataString!=null && eventdataString != '')
						{
							var eventdataObject=Ext.JSON.decode(eventdataString);
							var field;
							for(var i=0;i<eventdataObject.count;i=i+1)
							{
								switch (eventdataObject.field[i].xtype)
								{
									case 'textfield' :
										field=new Ext.form.field.Text({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,readOnly:true,blankText:'不能为空！'});
										break;
									case 'datefield' :
										field=new Ext.form.field.Date({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,readOnly:true,blankText:'不能为空！',format:'Y-m-d H:i:s'});
										break;
									default:
										field=new Ext.form.field.Text({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,readOnly:true,blankText:'不能为空！'});
								}
								eventdatafc.add(field);
							}
						}
					},
					showCassetteOrder:function(button){
						var me = this;
						var reqId = me.view.reqId;
						me.getCasettleOrderDetailListStore().on('beforeload', function (store, options) {
					        var new_params = {reqId: reqId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getCasettleOrderDetailListStore().load();	
						me.cassetteorderdetailview.show();
					},
					accpet : function(button) {
						var me = this, form = button.up('form');
						var data = form.getValues();
						var taskid = me.view.taskId;
						var submiturlk = me.view.submiturlk;
						if (Ext.Msg.confirm('提示', '确定批准该申请吗   ？', function(btn) { if (btn == 'yes') {
							var requestConfig = {
								clientValidation : true,
								url : submiturlk,
								params : {
									taskId : taskid,
									result : '批准',
									userId : Ext.util.Cookies.get('empSn')
								},
								method : 'POST',
								waitMsg : '数 据 载 入 中.......',
								successProperty : 'success',
								callback : function(options, success, response) {
									if (success == true) {
										var sign = "<span style='color:green;font-weight:bold;'>批准成功</span>";
										sysTipsManage.oaStatusInfo(sign, Ext
												.getCmp('sys-main-status-bar'));
										me.getGetTaskStore().load();
										me.view.down('fieldcontainer[name=eventdatafc]').removeAll();
										me.view.down('button[action=accept]').setVisible(false);
										me.view.down('button[action=reject]').setVisible(false);
										me.view.down('button[action=showcassetteorder]').setVisible(false);
									}
									if (success == false) {
										var msg = [ '数据查询出现错误！' ];
										alert(msg.join(''));
									}
								}
							}
							Ext.Ajax.request(requestConfig);
						}}));
					},
					reject : function(button) {
						var me = this, form = button.up('form');
						var data = form.getValues();
						var taskid = me.view.taskId;
						var submiturlk = me.view.submiturlk;
						if (Ext.Msg.confirm('提示', '确定驳回该申请吗？', function(btn) { if (btn == 'yes') {
							if (submiturlk == "jbpm/submitMarketManager.action"
									|| submiturlk == "jbpm/submitGeneralManager.action"
									|| submiturlk == "jbpm/submitItManager.action"
									|| submiturlk == "jbpm/submitBusinessManager.action"
									|| submiturlk == "jbpm/cassetteOrderByManagerAction.action"
										
									|| submiturlk == "jbpmovertime/submitItGroupManager.action"
									|| submiturlk == "jbpmovertime/submitItManager.action"
									|| submiturlk == "jbpmovertime/submitGeneralManager.action"
									|| submiturlk == "jbpmovertime/submitSellManager.action"
									|| submiturlk == "jbpmovertime/submitProductManager.action"
									|| submiturlk == "jbpmovertime/submitSubpackageManager.action"
									|| submiturlk == "jbpmovertime/submitBOSS.action"
									|| submiturlk == "jbpmovertime/submitMedicineboxManager.action"
									|| submiturlk == "jbpmovertime/submitFinanceManager.action"
									|| submiturlk == "jbpmovertime/submitMarketGroupManager.action"
									|| submiturlk == "jbpmovertime/submitBusinessManager.action"
									
									|| submiturlk == "jbpmbusinesstrip/submitItGroupManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitItManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitGeneralManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitSellManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitProductManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitSubpackageManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitBOSS.action"
									|| submiturlk == "jbpmbusinesstrip/submitMedicineboxManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitFinanceManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitMarketGroupManager.action"
									|| submiturlk == "jbpmbusinesstrip/submitBusinessManager.action") {
								me.rejectview.show();
							}
							else if (submiturlk == "jbpm/agencyAuthByMarketManagerAction.action"
									|| submiturlk == "jbpm/agencyAuthByBusinessManagerAction.action") {
								me.view
										.getForm()
										.submit(
												{
													clientValidation : true,
													url : 'jbpm/completeTaskAction.action',
													params : {
														taskId : taskid,
														result : '驳回',
														userId : Ext.util.Cookies.get('empSn')
													},
													method : 'POST',
													waitMsg : '数 据 载 入 中.......',
													successProperty : 'success',
													success : function(form,
															action) {
														var sign = "<span style='color:green;font-weight:bold;'>驳回上传成功</span>";
														sysTipsManage
																.oaStatusInfo(
																		sign,
																		Ext
																				.getCmp('sys-main-status-bar'));
														me.rejectview.close();
														me.view.down('fieldcontainer[name=eventdatafc]').removeAll();
														me.getGetTaskStore()
																.load();
													},
													failure : function(form,
															action) {
														if (action.failureType == 'server') {
															Ext.Msg
																	.alert(
																			'提示',
																			'申请失败,服务器端错误');
														}
														if (action.failureType == 'connect') {
															Ext.Msg
																	.alert(
																			'连接错误',
																			'指定路径连接错误!');
														}
														if (action.failureType == 'client') {
															Ext.Msg
																	.alert(
																			'提示',
																			'数据错误，非法提交');
														}
													}
												});
							} else {
								form
										.getForm()
										.submit(
												{
													clientValidation : true,
													url : submiturlk,
													params : {
														taskId : taskid,
														result : '驳回',
														userId : Ext.util.Cookies.get('empSn')
													},
													method : 'POST',
													waitMsg : '数 据 载 入 中.......',
													successProperty : 'success',
													success : function(form,
															action) {
														var sign = "<span style='color:green;font-weight:bold;'>驳回上传成功</span>";
														sysTipsManage
																.oaStatusInfo(
																		sign,
																		Ext
																				.getCmp('sys-main-status-bar'));
														me.getGetTaskStore()
																.load();
														me.view
																.down(
																		'fieldcontainer[name=eventdatafc]')
																.setVisible(false);
													},
													failure : function(form,
															action) {
														if (action.failureType == 'server') {
															Ext.Msg
																	.alert(
																			'提示',
																			'申请失败,服务器端错误');
														}
														if (action.failureType == 'connect') {
															Ext.Msg
																	.alert(
																			'连接错误',
																			'指定路径连接错误!');
														}
														if (action.failureType == 'client') {
															Ext.Msg
																	.alert(
																			'提示',
																			'数据错误，非法提交');
														}
													}
												});
							}// 待优化！
							me.view.down('button[action=accept]').setVisible(
									false);
							me.view.down('button[action=reject]').setVisible(
									false);
							me.view.down('button[action=showcassetteorder]').setVisible(
									false);
						}}));
					},
					addRejectReason : function(button) {
						var me = this;
						var taskid = me.view.taskId;
						var submiturlk = me.view.submiturlk;
						var rejectReason = me.rejectview.down(
								'textarea[name=reject_reason]').getValue();
						var requestConfig = {
							url : 'jbpm/addRejectReason.action',
							params : {
								taskId : taskid,
								rejectReason : rejectReason
							},
							method : 'POST',
							callback : function(options, success, response) {
								if (success == true) {
									Ext.Msg.alert('提示', '提交成功！');
								}
								if (success == false) {
									Ext.Msg.alert('提示', '提交失败！');
								}
							}
						}
						Ext.Ajax.request(requestConfig);
						me.submitReject(taskid,submiturlk);
					},
					submitReject:function(taskid,submiturlk){
						var me = this;
						me.view.getForm().submit(
								{
									clientValidation : true,
									url : submiturlk,
									params : {
										taskId : taskid,
										result : '驳回',
										userId : Ext.util.Cookies.get('empSn')
									},
									method : 'POST',
									waitMsg : '数 据 载 入 中.......',
									successProperty : 'success',
									success : function(form, action) {
										var sign = "<span style='color:green;font-weight:bold;'>驳回上传成功</span>";
										sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
										me.rejectview.close();
										me.view.down('fieldcontainer[name=eventdatafc]').removeAll();
										me.getGetTaskStore().load();
										me.view.down('button[action=accept]').setVisible(false);
										me.view.down('button[action=reject]').setVisible(false);
										me.view.down('button[action=showcassetteorder]').setVisible(false);
									},
									failure : function(form, action) {
										if (action.failureType == 'server') {
											Ext.Msg.alert('提示',
													'申请失败,服务器端错误');
										}
										if (action.failureType == 'connect') {
											Ext.Msg.alert('连接错误',
													'指定路径连接错误!');
										}
										if (action.failureType == 'client') {
											Ext.Msg.alert('提示',
													'数据错误，非法提交');
										}
									}
								});
					}
				});