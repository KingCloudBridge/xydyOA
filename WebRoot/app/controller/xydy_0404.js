/**
 * 酒店出差controller
 * 
 * @author Bridge
 * @2017年4月21日11:34:20
 */
Ext
		.define(
				'XYDYOA.controller.xydy_0404',
				{
					extend : 'Ext.app.Controller',
					views : [ 'financial.BookHotel',
							'financial.BookHotelDetail',
							'financial.BookHotelSubmit',
							'financial.BookHotelCheck' ],
					stores : [ 'BookHotel' ],
					models : [ 'BookHotel' ],
					requires : [ 'XYDYOA.store.EmployeeData' ],
					refs : [ {
						ref : "bookHotel",
						selector : "bookhotel"
					},{
						ref : "bookHotelCheck",
						selector : "bookhotelcheck"
					},{
						ref : "bookHotelSubmit",
						selector : "bookhotelsubmit"
					} ],
					init : function(currModulePage) {
						var me = this;
						currModulePage.add(Ext.widget('bookhotel'));
						me.view = Ext.widget('bookhoteldetail');

						me.getBookHotel().down('button[action=query]').on('click', me.query, me);
						me.getBookHotel().down('button[action=reset]').on('click', me.reset, me);
						me.getBookHotel().down('button[action=refresh]').on('click', me.refresh, me);
						me.getBookHotel().on('itemdblclick', me.loaddetail, me);
						me.view.down('button[action=check]').on('click',
								me.check, me);
						me.view.down('button[action=cancel]').on('click',
								me.cancel, me);
						// me.getYhCassetteHospShipLogList().down('button[action=reset]').on('click',me.reset,me);
						// me.getYhCassetteHospShipLogList().down('button[action=exportt]').on('click',me.exportt,me);
						// me.getYhCassetteHospShipLogList().on('itemdblclick',me.queryHosp,me);
						//		
						this.control( {});
						//		
						var store = me.getBookHotelStore();
						store.on('beforeload', function(store, options) {
							var conditions = me.getBookHotel().down(
									'form[name=searchform]').getValues();
							// delete conditions['hosp_code_ref'];
								var json = Ext.JSON.encode(conditions);
								var new_params = {
									jsonString : json
								};
								Ext.apply(store.proxy.extraParams, new_params);
							});
					},
					refresh : function(button) {
						var me = this;
						me.reset(button);
						me.query(button);
					},
					query : function(button) {
						var me = this;

						me.getBookHotelStore().currentPage = 1;
						me.getBookHotelStore().load();
					},
					reset : function(button) {
						var me = this;

						me.getBookHotel().down('form').form.reset();
					},
					loaddetail : function(grid, record) {
						var me = this;
						// me.loaddetailstore(record);
						me.view.down('form').loadRecord(record);
						me.getBookHotelCheck().down('form').loadRecord(record);
						if (record.data.order_flag == '0'){
							me.getBookHotelCheck().down('form').form.findField('hotel_room').setValue('大床房');
							me.getBookHotelCheck().down('form').form.findField('breakfast_flag').setValue('0');
							me.getBookHotelCheck().down('form').form.findField('payment').setValue('0');
							var time = new Date(record.data.arrival_date);
							time.setHours(20)
							me.getBookHotelCheck().down('form').form.findField('keep_time').setValue(time);
						}
						me.view.show();
					},
					check : function(button) {
						var me = this, win = button.up('window');
						var id = win.down('form').getValues().id
						records = me.getBookHotel().getSelectionModel().getSelection();
//						if(records[0].get('order_flag') != '0') {
//							Ext.Msg.alert('提示','只有"提交申请"状态下才能审核！');
//							return;
//						}
						me.getBookHotelCheck().down('hidden[name=id]').setValue(id);
						form = me.getBookHotelCheck().down('form');
						var data = form.getValues();
						var jsonData = Ext.JSON.encode(data);
						form.getForm().submit({
							clientValidation: true,
							url: 'financial/saveBookHotelCheckAction.action',
							params: {
									jsonString: jsonData
								},
							method: 'POST',
							waitMsg: '数 据 载 入 中.......',
							successProperty : 'success',
							success : function(form, action) {
								var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								win.close();
								me.getBookHotelStore().load();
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
							})
					},
					cancel : function(button) {
						var me = this, win = button.up('window');
						var id = win.down('form').getValues().id
						records = me.getBookHotel().getSelectionModel().getSelection();
						if(records[0].get('order_flag') != '0') {
							Ext.Msg.alert('提示','只有"提交申请"状态下才能审核！');
							return;
						}
						me.getBookHotelCheck().down('hidden[name=id]').setValue(id);
						form = me.getBookHotelCheck().down('form');
						var data = form.getValues();
						if (data.order_flag == '0'){
							Ext.Msg.alert('提示','只有"提交申请"状态才能作废');
							return;
						}
						var jsonData = Ext.JSON.encode(data);
						form.getForm().submit({
							clientValidation: true,
							url: 'financial/cancelBookHotelCheckAction.action',
							params: {
									jsonString: jsonData
								},
							method: 'POST',
							waitMsg: '数 据 载 入 中.......',
							successProperty : 'success',
							success : function(form, action) {
								var sign = "<span style='color:green;font-weight:bold;'>作废成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								win.close();
								me.getBookHotelStore().load();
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
							})
					}
				});