Ext
		.define(
				'XYDYOA.controller.xydy_0510',
				{
					extend : 'Ext.app.Controller',
					views : [ 'dict.DictCProjectList', 'dict.EditDictCProject',
							'dict.DictMemberDetailList',
							'dict.EditDictTeamMember' ],
					stores : [ 'DictCProject', 'AgencyData', 'TeamMemberData',
							'DictMemberDetail', 'EmployeeData', 'Public' ],
					models : [ 'DictCProject', 'DictTeamMember', 'Common',
							'Public' ],
					refs : [ {
						ref : "dictCProjectList",
						selector : "dictcprojectlist"
					}, {
						ref : "editDictCProject",
						selector : "editdictcproject"
					}, {
						ref : "dictMemberDetailList",
						selector : "dictmemberdetaillist"
					}, {
						ref : "editDictTeamMember",
						selector : "editdictteammember"
					} ],
					init : function(currModulePage) {
						var me = this;
						currModulePage.add(Ext.widget('dictcprojectlist'), Ext
								.widget('dictmemberdetaillist'));

						me.view = Ext.widget('editdictcproject');
						me.view.down('button[action=save]').on('click',
								me.saveDict, me);
						me.view.down('textfield[name=prj_name]').on('blur',
								me.createPYCode, me);

						me.memberView = Ext.widget('editdictteammember');
						me.memberView.down('button[action=save]').on('click',
								me.addMemberDict, me);

						me.getDictCProjectList().down('button[action=refresh]')
								.on('click', me.refresh, me);
						me.getDictCProjectList().down('button[action=add]').on(
								'click', me.addDict, me);
						me.getDictCProjectList().down('button[action=update]')
								.on('click', me.updateDict, me);
						me.getDictCProjectList().down('button[action=del]').on(
								'click', me.delDict, me);
						me.getDictCProjectList().down('button[action=reset]')
								.on('click', me.reset, me);
						me.getDictCProjectList().on('itemdblclick',
								me.loadForm, me);
						me.getDictCProjectList().on('itemclick', me.loadMember,
								me);

						me.getDictMemberDetailList().on('cellclick',
								me.modifyMember, me);
						this.control( {});
					},
					reset : function(button) {
						var me = this;
						me.getDictCProjectList().down('form').getForm().reset();
					},
					refresh : function(button) {
						var me = this;
						var data = me.getDictCProjectList().down('form')
								.getValues();
						var jsonData = Ext.JSON.encode(data);
						me.getDictCProjectStore().on(
								'beforeload',
								function(store, options) {
									var new_params = {
										jsonString : jsonData
									};
									Ext.apply(store.proxy.extraParams,
											new_params);
								});
						me.getDictCProjectStore().load();
					},
					loadForm : function(grid, record) {
						var me = this;
						me.view.saveOrUpdate = '1';
						me.view.down('form').loadRecord(record);
						me.view.show();
					},
					loadMember : function(grid, record) {
						var me = this;
						var team_code = record.get('team_code');
						me.getDictMemberDetailStore().on(
								'beforeload',
								function(store, options) {
									var new_params = {
										team_code : team_code
									};
									Ext.apply(store.proxy.extraParams,
											new_params);
								});
						me.getDictMemberDetailStore().load();
					},
					addDict : function(button) {
						var me = this;
						me.view.saveOrUpdate = '0';
						me.view.down('form').form.reset();
						me.view.show();
					},
					updateDict : function(button) {
						var me = this, record = me.getDictCProjectList()
								.getSelectionModel().getLastSelected();
						if (Ext.isEmpty(record)) {
							Ext.Msg.alert('请选择要删除的数据！');
							return;
						}
						me.view.saveOrUpdate = '1';
						me.view.down('form').loadRecord(record);
						me.view.show();
					},
					saveDict : function(button) {
						var me = this, win = button.up('window'), form = win
								.down('form');
						var data = form.getValues();
						delete data['hosp_name'];
						delete data['agent_name'];
						delete data['team_name'];
						var jsonData = Ext.JSON.encode(data);
						form
								.getForm()
								.submit(
										{
											clientValidation : true,
											url : (win.saveOrUpdate == '1') ? 'zd/updateCProjectAction.action'
													: 'zd/saveCProjectAction.action',
											params : {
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
												win.close();
												me.getDictCProjectStore()
														.load();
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
					addMemberDict : function(button) {
						var me = this, win = button.up('window'), form = win
								.down('form');
						var data = form.getValues();
						delete data['emp_name'];
						var jsonData = Ext.JSON.encode(data);
						form
								.getForm()
								.submit(
										{
											clientValidation : true,
											url : 'zd/saveCProjectTeamMemberAction.action',
											params : {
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
												win.close();
												me
														.loadMember(
																me
																		.getDictMemberDetailList(),
																me
																		.getDictCProjectList()
																		.getSelectionModel()
																		.getLastSelected());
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
					delDict : function(button) {
						var me = this, record = me.getDictCProjectList()
								.getSelectionModel().getLastSelected();
						if (Ext.isEmpty(record)) {
							Ext.Msg.alert('请选择要删除的数据！');
							return;
						}
						if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
							var requestConfig = {
								clientValidation : true,
								url : 'zd/delCProjectAction.action',
								params : {
									codes : record.get('prj_code')
								},
								method : 'POST',
								callback : function(options, success, response) {
									if (success == true) {
										var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
										sysTipsManage.oaStatusInfo(sign, Ext
												.getCmp('sys-main-status-bar'));
										me.getDictCProjectStore().load();
									}
									if (success == false) {
										var msg = [ '删除失败！' ];
										alert(msg.join(''));
									}
								}
							}
							Ext.Ajax.request(requestConfig);
						}}));
					},
					modifyMember : function(table, td, cellIndex, record, tr,
							rowIndex, e) {
						var me = this, record = me.getDictMemberDetailList()
								.getSelectionModel().getLastSelected();
						if (Ext.isEmpty(record)) {
							Ext.Msg.alert('请选择要删除的数据！');
							return;
						}
						if (me.getDictMemberDetailList().columns[cellIndex]
								.getId() == 'operation2') {
							if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
								var obj = {
									team_code : '',
									emp_code : ''
								};
								obj.team_code = record.get('team_code');
								obj.emp_code = record.get('emp_code');
								var jsonData = Ext.JSON.encode(obj);
								td.children[0].innerHTML = '<a style="color:blue;font-weight:bolder;cursor:pointer">正在删除...</a>';
								Ext.Ajax
										.request( {
											url : 'zd/delCProjectTeamMemberAction.action',
											params : {
												jsonString : jsonData
											},
											callback : function(option,
													success, response) {
												if (success == true) {
													td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">删除成功</a>';
													me
															.loadMember(
																	me
																			.getDictMemberDetailList(),
																	me
																			.getDictCProjectList()
																			.getSelectionModel()
																			.getLastSelected());
												} else {
													td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">删除失败</a>';
												}
											}
										});
							}}));
						}
						if (me.getDictMemberDetailList().columns[cellIndex]
								.getId() == 'operation1') {
							me.memberView.saveOrUpdate = '0';
							me.memberView.down('form').loadRecord(record);
							me.memberView.down('form').getForm().findField(
									'emp_name').setValue('');
							me.memberView.down('form').getForm().findField(
									'emp_name').hiddenEl.setValue('');
							me.memberView.down('form').getForm().findField(
									'team_name').setReadOnly(true);
							me.memberView.down('form').getForm().findField(
									'role_desc').setReadOnly(true);
							me.memberView.down('form').getForm().findField(
									'py_code').setReadOnly(true);
							me.memberView.show();
						}
					},
					createPYCode : function() {
						var me = this;
						var namestr = me.view.down('textfield[name=prj_name]')
								.getValue();
						var PY = XYDYOA.tinyCfg.PYCode;
						var len = namestr.length;
						var codestr = '';
						for ( var i = 0; i < len; i = i + 1) {
							var tempnamestr = namestr.substr(i, 1);
							var tempcodestr = '';
							for ( var t in PY) {
								if (PY[t].indexOf(tempnamestr) != -1) {
									tempcodestr = t.substr(0, 1).toUpperCase();
									break;
								}
							}
							codestr += tempcodestr;
						}
						me.view.down('textfield[name=py_code]').setValue(
								codestr);
					}
				});