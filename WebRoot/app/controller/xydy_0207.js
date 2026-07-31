Ext
		.define(
				'XYDYOA.controller.xydy_0207',
				{
					extend : 'Ext.app.Controller',
					views : [ 'approve.ProjectTrackManageList',
							'approve.ProjectTrackMessage',
							'approve.ProjectExecutionNotice',
							'approve.ContractNotifyInfo',
							'approve.ContractPayRecord',
							'approve.ContractPayRecordList',
							'approve.CasettleOrderDetailList',
							'approve.InvoiceRequest'
							],
					stores : [ 'ProjectTrackManage', 'EmployeeData','ContractNotifyInfo','ContractPayRecordList','CasettleOrderDetailList'],
					models : [ 'ProjectTrackManage','ContractNotifyInfo','ContractPayRecordList','CasettleOrderDetailList' ],
					requires : [ 'XYDYOA.store.ProjectData',
							'XYDYOA.store.EmployeeData' ],
					refs : [ {
						ref : "projectTrackManageList",
						selector : "projecttrackmanagelist"
					}, {
						ref : "projectTrackMessage",
						selector : "projecttrackmessage"
					}, {
						ref : "projectExecutionNotice",
						selector : "projectexecutionnotice"
					},{
						ref : "contractNotifyInfo",
						selector : "contractnotifyinfo"
					},{
						ref : "contractPayRecord",
						selector : "contractpayrecord"
					},{
						ref : "invoiceRequest",
						selector : "invoicerequest"
					}],
					init : function(currModulePage) {
						var me = this;
						currModulePage
								.add(Ext.widget('projecttrackmanagelist'));
						me.messageview = Ext.widget('projecttrackmessage');
						me.messageview.down('combo[name=contract_attachment]')
								.on('beforerender', me.loadAttachment, me);
						me.messageview.down('combo[name=contract_attachment]')
								.on('change', me.changeAttachment, me);

						me.notifyinfoview = Ext.widget('contractnotifyinfo');
						me.payrecordview = Ext.widget('contractpayrecord');
						me.payrecordviewlist = Ext.widget('contractpayrecordlist');
						me.casetteorderdetailview = Ext.widget('casettleorderdetaillist');
						me.casetteorderdetailview.down('filefield[name=excel]').on('change',me.put,me);
						me.casetteorderdetailview.down('button[action=save]').on('click',me.saveCasettleOrder,me);
						
						me.noticeview = Ext.widget('projectexecutionnotice');
						me.noticeview.down('button[action=save]').on('click',
								me.ProjectExecutionNotice, me);
						me.noticeview.down('selector[name=emp_name]').on(
								'select', me.addEmp, me);
						//发货申请
						me.invoicerequestview = Ext.widget('invoicerequest');
						
						//动作状态改变
						me.getProjectTrackManageList().on('beforerender',me.actionChange, me);
						
						me.getProjectTrackManageList().down(
								'selector[name=contract_content]').on('select',
								me.selectProject, me);
						me.getProjectTrackManageList().down(
								'button[action=refresh]').on('click',
								me.refresh, me);
						me.getProjectTrackManageList().columns[11].on('click',
								me.performAction, me);
						me.getProjectTrackManageList().columns[12].on('click',
								me.msgView, me);
						
						me.payrecordview.down('button[action=save]').on('click',me.saveContractPayRecord,me);
						me.payrecordview.down('button[action=import]').on('click',
								me.importNotice, me);
						me.payrecordview.down('selector[name=emp_name]').on(
								'select', me.addEmpInPay, me);
						
						
						this.control( {});
						me.getProjectTrackManageStore().on(
										'beforeload',
										function(store, options) {
											projectCode = me
													.getProjectTrackManageList()
													.down(
															'selector[name=contract_content]').hiddenEl
													.getValue();
											var new_params = {
												projectCode : projectCode
											};
											Ext.apply(store.proxy.extraParams,
													new_params);
										});
					},
					refresh : function(button) {
						var me = this;
						me.getProjectTrackManageStore().load();
					},
					selectProject : function(records) {
						var me = this;
						me.getProjectTrackManageStore().load({
											callback : function(record,options, success) {
												var status = record[0].data.task_item_reach_flag;
												var createdate = record[0].data.create_date;
												me.getProjectTrackManageList().down('displayfield[name=task_item_reach_flag]').setRawValue(status);
												me.getProjectTrackManageList().down('displayfield[name=create_date]').setValue(createdate);
											}
										});
					},
					performAction : function(grid, record) {
						var me = this;
						var record = me.getProjectTrackManageList()
								.getSelectionModel().getLastSelected();
						//防止执行过的误操
						if (record.data.task_item_reach_flag==1 && record.data.task_item_type == 1){
							return;
						}
						var projectCode = me.getProjectTrackManageList().down(
								'selector[name=contract_content]').hiddenEl.value;
						var contractCode = record.data.contract_code;
						var contractType = record.data.contract_type;
						var taskItemId = record.data.task_item_id;
						var taskItemaction = record.data.task_item_action;
						var contractName = me.getProjectTrackManageList().down('selector[name=contract_content]').value;
						var agencyCode =  record.data.agency_code;
						var agencyName = record.data.agency_name;
						var store = me.getProjectTrackManageStore();
						switch (contractType) {
						case '1':
							switch (taskItemId) {
							case 2:
								if (Ext.Msg.confirm('提示', '确定执行"' + taskItemaction + '"操作吗？', function(btn) { if (btn == 'yes') {
									var requestConfig = {
										clientValidation : true,
										url : 'jbpm/completeTaskReachFlagAction.action',
										params : {
											projectCode : projectCode,
											taskItemId : taskItemId								
										},
										method : 'POST',
										callback : function(options, success,
												response) {
											if (success == true) {
												var sign = "<span style='color:green;font-weight:bold;'>执行成功</span>";
												sysTipsManage
														.oaStatusInfo(
																sign,
																Ext
																		.getCmp('sys-main-status-bar'));
												me.getProjectTrackManageStore()
														.load();
											}
											if (success == false) {
												var msg = [ '执行操作失败！' ];
												alert(msg.join(''));
											}
										}
									}
									Ext.Ajax.request(requestConfig);
								}}));
								break;
							case 3:
								me.noticeview.down(	'displayfield[name=contract_name]').setValue(contractName);
								me.noticeview.down(
										'hiddenfield[name=prj_code]')
										.setValue(projectCode);
								me.noticeview.down(
										'hiddenfield[name=task_item_id]')
										.setValue(taskItemId);
								me.noticeview.down('textareafield[name=record_content]').setValue('请注意查收首付款');
								me.noticeview.contractcode = contractCode;
								me.noticeview.show();
								break;
							case 4:
								me.payrecordview.show();
								me.payrecordview.down('displayfield[name=contract_name]').setValue(contractName);
								me.payrecordview.down('hiddenfield[name=task_item_id]').setValue(taskItemId);
								me.payrecordview.down('hiddenfield[name=contract_code]').setValue(contractCode);
								me.payrecordview.down('hiddenfield[name=pay_id]').setValue(1);
								break;
							case 5:
								me.casetteorderdetailview.down('hiddenfield[name=task_item_id]').setValue(taskItemId);
								me.casetteorderdetailview.down('hiddenfield[name=prj_code]').setValue(projectCode);
								me.casetteorderdetailview.down('hiddenfield[name=contract_code]').setValue(contractCode);
								me.casetteorderdetailview.down('hiddenfield[name=hosp_code]').setValue(agencyCode);
								me.casetteorderdetailview.down('textfield[name=hosp_name]').setValue(agencyName);
								me.casetteorderdetailview.show();
								break;
							case 6:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 7:
								me.invoicerequestview.down('hiddenfield[name=task_item_id]').setValue(taskItemId);
								me.invoicerequestview.down('hiddenfield[name=prj_code]').setValue(projectCode);
								me.invoicerequestview.down('displayfield[name=contract_name]').setValue(contractName);
								me.invoicerequestview.down('displayfield[name=hosp_name]').setValue(agencyName);
								me.invoicerequestview.show();
								break;
							case 8:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 9:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 10:
								me.noticeview.down(	'displayfield[name=contract_name]').setValue(contractName);
								me.noticeview.down(
										'hiddenfield[name=contract_code]')
										.setValue(contractCode);
								me.noticeview.down(
										'hiddenfield[name=task_item_id]')
										.setValue(taskItemId);
								me.noticeview.down('textareafield[name=record_content]').setValue(agencyName+'注意催款！');
								me.noticeview.show();
								break;
							case 11:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 12:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 13:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 14:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 15:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 16:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								break;
							case 17:
								me.updateStatus(taskItemaction,projectCode,taskItemId,store);
								me.updateContractStatus(projectCode, store);
								me.getProjectTrackManageList().down('displayfield[name=task_item_reach_flag]').setRawValue(status);
								break;
							default:
								alert('未找到合适的动作')	};
								break;
						default:
							alert('未找到合适的task_item_type');
						}
					},
					msgView : function(grid, record) {
						var me = this;
						var record = me.getProjectTrackManageList()
								.getSelectionModel().getLastSelected();
						var status = record.store.data.items[0].data.task_item_reach_flag;
						var contractType = record.data.contract_type;
						var contractCode = record.data.contract_code;
						me.contractCode = contractCode;
						var taskItemId = record.data.task_item_id;
						var contractName = me.getProjectTrackManageList().down('selector[name=contract_content]').value;
						switch (contractType) {
						case '1':
							switch (taskItemId) {
							case 2:
								me.messageview.down('displayfield[name=contract_content]').setValue(contractName);
								me.messageview.down('displayfield[name=task_reach_flag]').setValue(status);
								me.messageview.down('form').loadRecord(record);
								me.messageview.show();
								break;
							case 3:
								me.notifyinfoview.contractcode = contractCode;
								me.getContractNotifyInfoStore().on('beforeload', function (store, options) {
							        var new_params = {contractCode: contractCode};
							        Ext.apply(store.proxy.extraParams, new_params);
							    });
								me.getContractNotifyInfoStore().load();	
								me.notifyinfoview.show();
								break;
							case 4:
//								me.notifyinfoview.contractcode = contractName;
								var contractCode = contractCode;
								me.getContractPayRecordListStore().on('beforeload', function (store, options) {
							        var new_params = {contractCode: contractCode};
							        Ext.apply(store.proxy.extraParams, new_params);
							    });
								me.getContractPayRecordListStore().load();	
								me.payrecordviewlist.show();
								break;
							default:
								alert('未找到合适的task_item_id');
							}
							break;
						default:
							alert('未找到合适的contractType');
						}
					},
					loadAttachment : function(combo, nv, ov, eOpts) {
						var me = this;
						var attachmentCombo = combo.up('form').getForm()
								.findField('contract_attachment');
						var attachmentStore = attachmentCombo.getStore();
						var contractCode = me.contractCode;
						attachmentStore
								.on(
										'load',
										function(store, operation, eOpts) {
											store
													.filterBy(function(record) {
														return record
																.get('contract_code') == contractCode;
													});
										});
						attachmentStore.load();
						me.changeAttachment(attachmentStore);
					},
					changeAttachment : function(combo) {
						var me = this;
						var code = me.contractCode;
						var id = combo.value;
						var requestConfig = {
							url : 'zd/downloadContractPicAction.action',
							params : {
								code : code,
								id : id
							},
							method : 'POST',
							callback : function(options, success, response) {
								if (success == true) {
									var res = Ext.JSON
											.decode(response.responseText
													.trim());
									me.messageview.down('image').setSrc(
											res.path + res.filename);
								}
								if (success == false) {
									Ext.Msg.alert('提示', '附件加载出错！');
								}
							}
						}
						Ext.Ajax.request(requestConfig);
					},
					ProjectExecutionNotice : function(button) {
						var me = this;
						var win = button.up('window');
						var form = win.down('form');
						var data = form.getValues();
						var projectCode = me.noticeview.down(
								'hiddenfield[name=prj_code]').getValue();
						var contractCode = me.noticeview.contractcode;
						var taskItemId = me.noticeview.down(
								'hiddenfield[name=task_item_id]').getValue();
						var notifyInfo = me.noticeview.down(
						'textareafield[name=record_content]').getValue();
						var contractName = me.noticeview	.down('displayfield[name=contract_name]').getValue();
						var textemps = me.noticeview.down('form').form.findField('group_member_info').getValue();
						
						var extra="当前合同:"+contractName+"\n收件人:"+textemps;

						// 发送消息
						var msgobject = {
								"message_id":"-1",
								"message_type":"1",
								"message_content":"",
								"send_emp":"",
								"receive_emp":"",
								"occur_time":"",
								"send_time":"",
								"status":"0"};
							
							var content=data["record_content"];
							
							var sendemp=data["record_emp"];
							
							var receiveemp=data["group_member_info"].trim();
							
							msgobject.message_content=content+'\n\n──────────\n'+extra;
							msgobject.send_emp=sendemp;
							msgobject.receive_emp=receiveemp;
							
							var msgjson = Ext.JSON.encode(msgobject);
							var requestConfig = {
								url : 'message/sendMessageAction.action',
								params : {jsonString : msgjson},
								method : 'POST'
						}
						Ext.Ajax.request(requestConfig);
						win.close();
						var requestStatusConfig = {
							clientValidation : true,
							url : 'jbpm/updatePaymentStatusAction.action',
							params : {
								projectCode : projectCode,
								contractCode : contractCode,
								taskItemId : taskItemId,
								notifyInfo : notifyInfo
							},
							method : 'POST',
							callback : function(options, success, response) {
								if (success == true) {
									var sign = "<span style='color:green;font-weight:bold;'>执行成功</span>";
									sysTipsManage.oaStatusInfo(sign, Ext
											.getCmp('sys-main-status-bar'));
									me.getProjectTrackManageStore().load();
								}
								if (success == false) {
									var msg = [ '执行操作失败！' ];
									alert(msg.join(''));
								}
							}
						}
						Ext.Ajax.request(requestStatusConfig);
					},
					addEmp : function(button) {
						var me = this;

						var selector = me.noticeview
								.down('selector[name=emp_name]');

						var textemps = me.noticeview.down('form').form
								.findField('group_member_info');

						// 组合选中员工和其微信号
						var empcode = selector.hiddenEl.getValue();
						var store = me.getEmployeeDataStore();
						var index = store.findExact('code', empcode);
						var empname = '', empwxcode = '';
						if (index != -1) {
							var employee = store.getAt(index);
							empname = employee.get('name');
							empwxcode = employee.get('d_code');
						}
						textemps.setValue(textemps.getValue() + '\n' + empname
								+ '(' + empwxcode + ')');
						
						selector.setValue('');
						selector.hiddenEl.setValue('');
						
						selector.focus();
					},
					saveContractPayRecord:function(button){
						var me = this,win = button.up('window'), 
						form = win.down('form');
						var data = form.getValues();
						var taskItemId = me.payrecordview.down(
						'hiddenfield[name=task_item_id]').getValue();
						
						delete data['task_item_id'];
						delete data['emp_name'];
						delete data['emp_code'];
						delete data['group_member_info'];
						delete data['record_content'];
						delete data['occur_time'];
						delete data['record_emp'];
						delete data['status'];
						delete data['event_data'];
						delete data['last_message_time'];
						delete data['message_frequency'];
						delete data['frequency_flag'];
						delete data['message_status'];
						
						var jsonData = Ext.JSON.encode(data);
						form.getForm().submit({
							clientValidation : true,
							url : 'jbpm/saveContractPayRecordAction.action',
							params : {
								jsonString : jsonData
								},
							method : 'POST',
							waitMsg : '数 据 载 入 中.......',
							successProperty : 'success',
							success : function(form, action) {
								var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								//更新表单状态
								var prjCode = data['prj_code'];
								me.completeTaskReachFlag(prjCode,taskItemId);
								//
								var notifyInfo = me.payrecordview.down(
								'textareafield[name=record_content]').getValue();
								var contractName = me.payrecordview	.down('displayfield[name=contract_name]').getValue();
								var textemps = me.payrecordview.down('form').form.findField('group_member_info').getValue();
		
								// 发送消息
								var msgobject = {
										"message_id":"-1",
										"message_type":"1",
										"message_content":"",
										"send_emp":"",
										"receive_emp":"",
										"occur_time":"",
										"send_time":"",
										"status":"0"};
									
								var content = me.payrecordview	.down('textareafield[name=record_content]').getValue();
								
							    var sendemp = Ext.util.Cookies.get('userId');
								
							    var receiveemp = me.payrecordview.down('form').form.findField('group_member_info').getValue().trim();
								
							    	msgobject.message_content=content
									msgobject.send_emp=sendemp;
									msgobject.receive_emp=receiveemp;
									
									var msgjson = Ext.JSON.encode(msgobject);
									var requestConfig = {
										url : 'message/sendMessageAction.action',
										params : {jsonString : msgjson},
										method : 'POST'
								}
								Ext.Ajax.request(requestConfig);
								//
								win.close();
							},
							failure : function(form, action) {
								if (action.failureType == 'server') {
									Ext.Msg.alert('提示', '保存失败,服务器端错误');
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
					addEmpInPay: function(button) {
						var me = this;

						var selector = me.payrecordview
								.down('selector[name=emp_name]');

						var textemps = me.payrecordview.down('form').form
								.findField('group_member_info');

						// 组合选中员工和其微信号
						var empcode = selector.hiddenEl.getValue();
						var store = me.getEmployeeDataStore();
						var index = store.findExact('code', empcode);
						var empname = '', empwxcode = '';
						if (index != -1) {
							var employee = store.getAt(index);
							empname = employee.get('name');
							empwxcode = employee.get('d_code');
						}
						textemps.setValue(textemps.getValue() + '\n' + empname
								+ '(' + empwxcode + ')');

						selector.setValue('');
						selector.hiddenEl.setValue('');

						selector.focus();
					},
					importNotice:function(button){
						var me = this;
						var win = button.up('window');
						var form = win.down('form');
						var data = form.getValues();
						
						var contractName = me.payrecordview.down('displayfield[name=contract_name]').getValue();
						var payDate = data.pay_date;
						var payAmount = data.pay_amount;
						var payRate = data.pay_rate;
						var payDesc = data.pay_desc;
						
						var notice = me.payrecordview.down('textareafield[name=record_content]');
						var str = '\n──────────\n【项目】:'+contractName+'\n【日期】:'+payDate+'\n【金额】:'+payAmount+'\n【比例】:'+payRate+'\n【备注】:'+payDesc+'';
						me.payrecordview.down('textareafield[name=record_content]').setValue(notice.value+=str);
					},
					put:function(button){
						var me = this,win = button.up('window'), 
						form = win.down('form');
						var data = form.getValues();
						delete data['hosp_code'];
						delete data['order_date'];
						delete data['casette_order_detail'];
						
						var jsonData = Ext.JSON.encode(data);
						
						form.getForm().submit({
							clientValidation : true,
							url : 'jbpm/saveExcelAction.action',
							params : {
								jsonString : jsonData
								},
							method : 'POST',
							waitMsg : '数 据 载 入 中.......',
							successProperty : 'success',
							success : function(form, action) {
								var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								var reqId = Ext.JSON.decode(action.response.responseText).reqId;
								me.casetteorderdetailview.down('hiddenfield[name=req_id]').setValue(reqId);
								me.getCasettleOrderDetailListStore().on('beforeload', function (store, options) {
							        var new_params = {reqId: reqId};
							        Ext.apply(store.proxy.extraParams, new_params);
							    });
								me.getCasettleOrderDetailListStore().load();	
							},
							failure : function(form, action) {
								if (action.failureType == 'server') {
									Ext.Msg.alert('提示', '保存失败,服务器端错误');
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
					saveCasettleOrder : function(button) {
						var me = this,win = button.up('window'), 
						form = win.down('form');
						var data = form.getValues();
//						var taskItemId = data['task_item_id'];
//						var prjCode = me.casetteorderdetailview.down('hiddenfield[name=prj_code]').getValue();
						
						var jsonData = Ext.JSON.encode(data);
						form.getForm().submit(
										{
											clientValidation : true,
											url : 'jbpm/submitCasettleOrderAction.action',
											params : {
												userId : Ext.util.Cookies
														.get('empSn'),
												role : Ext.util.Cookies
														.get('empName'),
												jsonString : jsonData
											},
											method : 'POST',
											waitMsg : '数 据 载 入 中.......',
											successProperty : 'success',
											success : function(form, action) {
												var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
												sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
												win.close();
											},
											failure : function(form, action) {
												if (action.failureType == 'server') {
													Ext.Msg.alert('提示',
															'保存失败,服务器端错误');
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

					},
					//通用更新状态
					completeTaskReachFlag:function(contractCode,taskItemId){
						var me = this;
						var requestStatusConfig = {
								clientValidation : true,
								url : 'jbpm/completeTaskReachFlagAction.action',
								params : {
									contractCode : contractCode,
									taskItemId : taskItemId
								},
								method : 'POST',
								callback : function(options, success, response) {
									if (success == true) {
										var sign = "<span style='color:green;font-weight:bold;'>执行成功</span>";
										sysTipsManage.oaStatusInfo(sign, Ext
												.getCmp('sys-main-status-bar'));
										me.getProjectTrackManageStore().load();
									}
									if (success == false) {
										var msg = [ '执行操作失败！' ];
										alert(msg.join(''));
									}
								}
							}
							Ext.Ajax.request(requestStatusConfig);
					},
					//动作状态改变
					actionChange:function(store){
						var count = store;
					},
					//更新状态
					updateStatus:function(taskItemaction,projectCode,taskItemId,store){
						if (Ext.Msg.confirm('提示', '确定执行"' + taskItemaction + '"操作吗？', function(btn) { if (btn == 'yes') {
							var requestConfig = {
								clientValidation : true,
								url : 'jbpm/completeTaskReachFlagAction.action',
								params : {
									projectCode : projectCode,
									taskItemId : taskItemId								
								},
								method : 'POST',
								callback : function(options, success,
										response) {
									if (success == true) {
										var sign = "<span style='color:green;font-weight:bold;'>执行成功</span>";
										sysTipsManage
												.oaStatusInfo(
														sign,
														Ext
																.getCmp('sys-main-status-bar'));
										store.load();
									}
									if (success == false) {
										var msg = [ '执行操作失败！' ];
										alert(msg.join(''));
									}
								}
							}
							Ext.Ajax.request(requestConfig);
						}}));
					},
					//更新合同签订状态
					updateContractStatus:function(projectCode,store){
						var requestConfig = {
								clientValidation : true,
								url : 'jbpm/updateContractStatusAction.action',
								params : {
									projectCode : projectCode					
								},
								method : 'POST',
								callback : function(options, success,response) {
									if (success == true) {
										var sign = "<span style='color:green;font-weight:bold;'>状态更新成功</span>";
										sysTipsManage.oaStatusInfo(
												sign,Ext.getCmp('sys-main-status-bar'));
										store.load();
									}
									if (success == false) {
										var msg = [ '执行操作失败！' ];
										alert(msg.join(''));
									}
								}
							}
							Ext.Ajax.request(requestConfig);
					}
				});
