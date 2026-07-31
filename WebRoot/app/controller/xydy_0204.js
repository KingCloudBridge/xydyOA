Ext
		.define(
				'XYDYOA.controller.xydy_0204',
				{
					extend : 'Ext.app.Controller',
					views : [ 'approve.AddAgencyAuth',
							'approve.ApproveImageWindow' ],
					requires: [
					           'XYDYOA.store.DealerData',
					           'XYDYOA.store.ProjectData'
					       ],
					// stores : [ 'MarketAgencyAuth' ],
					// models : [ 'MarketAgencyAuth' ],
					refs : [ {
						ref : "addAgencyAuth",
						selector : "addagencyauth"
					}, {
						ref : "approveImageWindow",
						selector : "approveimagewindow"
					} ],
					init : function(currModulePage) {
						var me = this;
						currModulePage.add(Ext.widget('addagencyauth'));

//						me.getAddAgencyAuth().on('beforerender', me.deploy, me);
						me.imgwin = Ext.widget('approveimagewindow');
						me.getAddAgencyAuth().down('button[action=save]').on(
								'click', me.saveMarketAgencyAuth, me);

						me.getAddAgencyAuth()
								.down('datefield[name=auth_bdate]').on(
										'select', me.changeBdate, me);

						me.getAddAgencyAuth().down('selector[name=prj_name]')
								.on('select', me.checkProjectName, me);

						// me.imgwin.on('close',me.imgwinClosing,me);
						this.control( {});

					},
					deploy : function() {
						Ext.Ajax.request( {
							url : 'jbpm/deployAgencyAuth.action'
						});
					},
					// 检查项目名是否被占用
					checkProjectName : function() {
						var me = this;
						var form = me.getAddAgencyAuth().getForm();
						var data = form.getValues();
						Ext.Ajax.request( {
							url : 'market/checkProjectnameAction.action',
							params : {
								agency_code : data['agency_code'],
								prj_code : data['prj_code']
							},
							callback : function(option, success, response) {
								if (response.responseText.trim() == "false") {
									me.getAddAgencyAuth().down(
											'displayfield[name=prjcodeMsg]')
											.setValue('');
								} 
								if (response.responseText.trim() == "true") {
									me.getAddAgencyAuth().down(
											'displayfield[name=prjcodeMsg]')
											.setValue('该代理商授权已存在！');
								}
							}
						});
					},
					saveMarketAgencyAuth : function(button) {
						var me = this;
						var form = button.up('form');
						var data = form.getValues();
						var data = form.getValues();
						var agencyName = data['agency_name'];
						var prjName = data['prj_name'];
						var signEmpName = data['sign_emp_name'];
						var authtypename = me.getAddAgencyAuth().down(
								'radiogroup').getChecked()[0].boxLabel;
						delete data['agency_name'];
						delete data['prj_name'];
						delete data['sign_emp_name'];
						var jsonData = Ext.JSON.encode(data);
						form
								.getForm()
								.submit(
										{
											clientValidation : true,
											url : 'jbpm/submitAgencyAuthAction.action',
											params : {
												userId : Ext.util.Cookies
														.get('empSn'),
												role : Ext.util.Cookies
														.get('empName'),
												agencyName : agencyName,
												prjName : prjName,
												signEmpName : signEmpName,
												authTypeName : authtypename,
												jsonString : jsonData
											},
											method : 'POST',
											waitMsg : '数 据 载 入 中.......',
											successProperty : 'success',
											success : function(form, action) {
												var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
												sysTipsManage
														.oaStatusInfo(
																sign,
																Ext
																		.getCmp('sys-main-status-bar'));
												me.getAddAgencyAuth().down(
														'button[action=save]')
														.setVisible(false);
												me.getAddAgencyAuth().down(
														'button[action=cancel]')
														.setVisible(false);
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
					changeBdate : function() {
						var me = this;
						var start = me.getAddAgencyAuth().down(
								'datefield[name=auth_bdate]').getValue();
						me.getAddAgencyAuth()
								.down('datefield[name=auth_edate]')
								.setMinValue(start);
					}
				});
