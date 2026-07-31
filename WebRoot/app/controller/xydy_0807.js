/**
 * 药盒发货管理controller
 * 
 * @author Pumbaa
 * @2015年12月21日10:45:01
 */
Ext.define('XYDYOA.controller.xydy_0807', {
	extend : 'Ext.app.Controller',
	views : ['cassette.YhCassetteShipInfoList', 'cassette.EditYhCassetteShipInfo','cassette.YhCassetteShipDetailList','cassette.EditYhCassetteShipDetail','cassette.YhCassetteVoucherOutDetailListWin'],
	stores : ['YhCassetteShipInfo', 'YhCassetteShipDetail', 'CboVoucherIdListByAgencyId','YhCassetteVoucherDetailOut', 'YhCassetteOrderSummaryToShipInfo'],
	models : ['YhCassetteShipInfo', 'YhCassetteShipDetail', 'Common','YhCassetteVoucherDetailOut', 'YhCassetteOrderSummaryToShipInfo'],
	requires : [ 'XYDYOA.store.AgencyData' ],
	refs : [{
		ref : "yhCassetteShipInfoList",
		selector : "yhcassetteshipinfolist"
	},{
		ref : "editYhCassetteShipInfo",
		selector : "edityhcassetteshipinfo"
	},{
		ref : "yhCassetteShipDetailList",
		selector : "yhcassetteshipdetaillist"
	},{
		ref : "editYhCassetteShipDetail",
		selector : "edityhcassetteshipdetail"
	},{
		ref : "yhCassetteVoucherOutDetailListWin",
		selector : "yhcassettevoucheroutdetaillistwin"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('yhcassetteshipinfolist'));
		currModulePage.add(Ext.widget('yhcassetteshipdetaillist'));
		me.editinfowin = Ext.widget('edityhcassetteshipinfo');
		me.editdetailwin = Ext.widget('edityhcassetteshipdetail');
		me.voucheroutdetailwin = Ext.widget('yhcassettevoucheroutdetaillistwin');
		
		me.getYhCassetteShipInfoList().on('itemclick',me.loadDetailList,me);
//		me.getYhCassetteShipInfoList().on('itemdblclick',me.load,me);
        me.getYhCassetteShipInfoList().on('edit',me.syncShipInfo,me);
		me.getYhCassetteShipInfoList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhCassetteShipInfoList().down('button[action=add]').on('click',me.add,me);
		me.getYhCassetteShipInfoList().down('button[action=update]').on('click',me.update,me);
		me.getYhCassetteShipInfoList().down('button[action=deletee]').on('click',me.deletee,me);
		me.getYhCassetteShipInfoList().down('button[action=confirm]').on('click',me.confirm,me);
		me.getYhCassetteShipInfoList().down('button[action=print]').on('click',me.print,me);
		me.getYhCassetteShipInfoList().down('button[action=search]').on('click',me.search,me);
		me.getYhCassetteShipInfoList().down('button[action=reset]').on('click',me.reset,me);
		me.getYhCassetteShipInfoList().down('button[action=export]').on('click',me.exportExcel,me);
		
		me.editinfowin.down('button[action=save]').on('click',me.save,me);
		me.editinfowin.down('grid').on('itemclick',me.fillorder,me);
		
		me.editdetailwin.down('button[action=adddetail]').on('click',me.adddetail,me);
		me.editdetailwin.down('button[action=deldetail]').on('click',me.deletedetail,me);
		me.editdetailwin.down('button[action=save]').on('click',me.save,me);
		me.editdetailwin.down('button[action=closedetailwin]').on('click',me.closedetailwin,me);
		me.editdetailwin.down('grid').on('edit', me.syncShipstatus, me);
		
		me.voucheroutdetailwin.down('button[action=savecas]').on('click',me.savecas,me);
		me.voucheroutdetailwin.down('button[action=closecaswin]').on('click',me.closecaswin,me);
		me.voucheroutdetailwin.down('combobox[name=voucherid]').on('change',me.searchvoucher,me);
		
		this.control({});
		
		var store = me.getYhCassetteShipInfoStore();
		store.on('beforeload', function(store, options) {
			var conditions = me.getYhCassetteShipInfoList().down('form[name=searchform]').getValues();
			delete conditions['hosp_code_ref'];
			var json = Ext.JSON.encode(conditions);
			var new_params = {
					jsonString : json
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});

		/*
		var view = me.getYhCassetteShipInfoList().getView();
		view.on('beforerefresh', function(v) {
			v.scrollTop = v.el.dom.scrollTop;
			v.scrollHeight = v.el.dom.scrollHeight;
		});
		view.on('refresh', function(v) {
			v.el.dom.scrollTop = v.scrollTop + (v.scrollTop == 0 ? 0 : v.el.dom.scrollHeight - v.scrollHeight);
		});
		*/
	},
	syncShipInfo : function(editor, table, td, cellIndex, record, tr, rowIndex, e) {
		var me = this;
		var cassette = table.record;
		if(cassette.data.confirm_flag == "1"){
			Ext.Msg.alert('提示', '审核后的发货单不能更改订单号！');
			return;
		};
		delete cassette.data.hosp_code_ref;
		delete cassette.data.ship_emp_ref;
		delete cassette.data.confirm_emp_ref;
		delete cassette.data.order_type;
		delete cassette.data.whether_pay;
		var jsonData = Ext.JSON.encode(cassette.data);
		var requestConfig = {
			clientValidation : true,
			url : 'cassette/updateYhCassetteShipInfoAction.action',
			params : {
				jsonString : jsonData
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>更新发货单号成功！</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getYhCassetteShipInfoStore().load();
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
		}
		Ext.Ajax.request(requestConfig);
		
		
	},
	refresh : function(button) {
		var me = this;
		me.reset(button);
		me.search(button);
	},
	loadDetailList : function(grid, record) {
		var me = this;
		var id = me.getYhCassetteShipInfoList().getSelectionModel().getLastSelected().data['ship_id'];
		var no = me.getYhCassetteShipInfoList().getSelectionModel().getLastSelected().data['ship_no'];
		
		var stored = me.getYhCassetteShipDetailStore();
		stored.on('beforeload', function(storea, options) {
			var new_params = {
				id : id
			};
			Ext.apply(stored.proxy.extraParams, new_params);
		});
		stored.load();
		
		me.getYhCassetteShipDetailList().setTitle("药盒发货详情（" + no + "）");
	},
	load : function(grid, record) {
		var me = this;
		
		if(record.data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已确认的发货单不能被更改！');
			return;
		}
		
		me.editdetailwin.down('form').loadRecord(record);
		
		var store=me.getCboVoucherIdListByAgencyIdStore();
		store.on('beforeload', function(store, options) {
			var new_params = {
					id : record.data.hosp_code
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
		store.load();
		me.voucheroutdetailwin.down('label').setText(record.data.hosp_code_ref + ' 的出库单编号列表：');
		
		me.editdetailwin.show();
	},
	add : function(button) {
		var me = this;
		
		me.editinfowin.down('form').form.reset();
		me.editinfowin.down('form').form.findField('order_no').hidden = true;
		me.editinfowin.down('form').form.findField('order_date').hidden = true;
		me.editinfowin.down('form').form.findField('track_no').hidden = true;
		me.editinfowin.down('form').form.findField('remark').hidden = true;

		Ext.Ajax.request( {
			url : 'cassette/getNewestShipInfoIDAction.action',
			callback : function(option, success, response) {
				if (success) {
					me.editinfowin.down('form').form.findField('ship_no').setValue(Ext.decode(response.responseText).id);
					me.getYhCassetteOrderSummaryToShipInfoStore().load();
				}
			}
		});
		
		me.editinfowin.show();
	},
	update : function(button) {
		var me = this;
		
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		
		if(records[0].data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已确认的发货单不能被更改！');
			return;
		}
		
		me.editdetailwin.down('form').loadRecord(records[0]);
		
		var store=me.getCboVoucherIdListByAgencyIdStore();
		store.on('beforeload', function(store, options) {
			var new_params = {
					id : records[0].data.hosp_code
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
		store.load();
		me.voucheroutdetailwin.down('label').setText(records[0].data.hosp_code_ref + ' 的出库单编号列表：');
		
		me.editdetailwin.show();
	},
	save : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var ship_date = data['ship_date'];
		if(win.saveOrUpdate == '1'){
			delete data['hosp_code_ref'];
			delete data['ship_emp_ref'];
			delete data['confirm_emp_ref'];
			delete data['order_type'];
			delete data['whether_oem'];
			var jsonData = Ext.JSON.encode(data);			
			form.getForm().submit({
				clientValidation : true,
				url : (win.saveOrUpdate=='1')?'cassette/updateYhCassetteShipInfoAction.action':'cassette/saveYhCassetteShipInfoAction.action',
				params : {
					jsonString : jsonData
				},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					win.close();
					me.getYhCassetteShipInfoStore().load();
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
		}else{
			var cassettes = win.down('grid').getSelectionModel().getSelection();
			for(var i = 0; i < cassettes.length; i = i + 1)
			{
//				var index = me.getYhCassetteShipDetailStore().findExact('cas_id',cassettes[i].data['cas_id']);
//				if(index == -1)
//					ids += cassettes[i].data['cas_id'] + ' ';
				var data = cassettes[i].data;
				delete data['hosp_code_ref'];
				delete data['ship_emp_ref'];
				delete data['confirm_emp_ref'];
				delete data['order_type'];
				delete data['whether_oem'];
				data['order_emp']= Ext.util.Cookies.get('empSn');
				data['ship_emp']= Ext.util.Cookies.get('empSn');
				data['ship_date']=ship_date;
				data['confirm_flag']= 0;
				var jsonData = Ext.JSON.encode(data);
				
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'cassette/updateYhCassetteShipInfoAction.action':'cassette/saveYhCassetteShipInfoAction.action',
					params : {
						jsonString : jsonData
					},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getYhCassetteShipInfoStore().load();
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
				sleep(1000);
			}		
		}
	},
	deletee : function(button) {
		var me = this;
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		
		if(records[0].data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已确认的发货单不能被删除！');
			return;
		}
		
		if(Ext.Msg.confirm('提示', '确认删除“' + records[0].data['hosp_code_ref'] + '”的发货单“' + records[0].data['ship_no'] + '”吗？', function(btn) { if(btn == 'yes') {
			var data = records[0].data;
			
			delete data['hosp_code_ref'];
			delete data['ship_emp_ref'];
			delete data['confirm_emp_ref'];
			delete data['order_type'];
			delete data['whether_oem'];
			
			var jsonData = Ext.JSON.encode(data);
			
			var requestConfig = {
				clientValidation : true,
				url : 'cassette/delYhCassetteShipInfoAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getYhCassetteShipInfoStore().load();
						me.getYhCassetteShipDetailStore().removeAll();
					}
					if (success == false) {
						var msg = ['删除失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	search : function(button) {
		var me = this;
		
		me.getYhCassetteShipInfoStore().currentPage=1;
		me.getYhCassetteShipInfoStore().load();
		me.getYhCassetteShipDetailStore().removeAll();
		me.getYhCassetteShipDetailList().setTitle("药盒发货详情");
	},
	reset : function(button) {
		var me = this;
		
		me.getYhCassetteShipInfoList().down('form').form.reset();
	},
	fillorder : function(grid, record) {
		var me = this;
		
		var form = me.editinfowin.down('form').form;
		
		form.findField('hosp_code').setValue(record.data['hosp_code']);
		form.findField('hosp_code_ref').setValue(record.data['hosp_code_ref']);
		form.findField('order_no').setValue(record.data['order_no']);
		form.findField('order_date').setValue(record.data['order_date']);
	},
	
	
	adddetail : function(button) {
		var me = this;
		
		me.voucheroutdetailwin.show();
	},
	deletedetail : function(button) {
		var me = this;
		
		var records = me.editdetailwin.down('grid').getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的药盒！');
			return;
		}
		if(Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if(btn == 'yes') {
			var data = records[0].data;
			
			delete data['cas_code_ref'];
			delete data['drug_goodsname'];
			delete data['drug_name'];
			delete data['drug_spec'];
			delete data['manufacture']; 
			delete data['cup']; 
			delete data['vane'];
			delete data['slidingholder'];
			delete data['tip'];
			delete data['partition_plate']; 
			delete data['rpm'];
			delete data['gue_flag'];
			
			var jsonData = Ext.JSON.encode(data);
			
			var requestConfig = {
				clientValidation : true,
				url : 'cassette/delYhCassetteShipDetailAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getYhCassetteShipDetailStore().load();
					}
					if (success == false) {
						var msg = ['删除失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	savecas : function(button) {
		var me = this;
		var win = button.up('window');
		var cassettes = win.down('grid').getSelectionModel().getSelection();
		
		if(Ext.isEmpty(cassettes))
			return;
		
		var voucherid = win.down('combobox[name=voucherid]').getValue();

		var ids = '';
		for(var i = 0; i < cassettes.length; i = i + 1)
		{
			var index = me.getYhCassetteShipDetailStore().findExact('cas_id',cassettes[i].data['cas_id']);
			if(index == -1)
				ids += cassettes[i].data['cas_id'] + ' ';
		}
		if(ids == '')
		{
			Ext.Msg.alert('提示','所选药盒全部已经存在！');
			return;
		}
		
		var shipid = me.editdetailwin.down('form').form.findField('ship_id').getValue();
		var json = '{"shipid" : "' + shipid + '", "voucherid" : "' + voucherid + '"}';
		var requestConfig = {
			clientValidation : true,
			url : 'cassette/saveYhCassetteShipDetailAction.action',
			params : {
				jsonString : json,
				id : ids
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.getYhCassetteShipDetailStore().load();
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
		}
		Ext.Ajax.request(requestConfig);
		
		win.close();
	},
	searchvoucher : function(button) {
		var me = this;
		
		var win = button.up('window');
		var voucherid = win.down('combobox[name=voucherid]').getValue();
		var store = me.getYhCassetteVoucherDetailOutStore();
		store.on('beforeload', function(storea, options) {
			var new_params = {
				id : voucherid
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
		store.load();
	},
	
	closedetailwin : function(button) {
		var me = this;
		
		me.editdetailwin.close();
	},
	closecaswin : function(button) {
		var me = this;
		
		me.voucheroutdetailwin.close();
	},
	
	syncShipstatus : function(editor, table, td, cellIndex, record, tr, rowIndex, e) {
		var me = this;
		var cassette = table.record;
		
		var shipid = me.editdetailwin.down('form').form.findField('ship_id').getValue();
		var itemid = cassette.data['item_id'];
		var shipstatus = table.record.data['ship_status'];
		var casremark = table.record.data['cas_remark'];
		
		var object = {
				shipid : shipid + '',
				itemid : itemid + '',
				shipstatus : shipstatus + '',
				casremark : casremark +''
		};
		var requestConfig = {
			clientValidation : true,
			url : 'cassette/updateYhCassetteShipDetailAction.action',
			params : {
				jsonString : Ext.JSON.encode(object)
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.getYhCassetteShipDetailStore().load();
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
		}
		Ext.Ajax.request(requestConfig);
	},
	
	
	confirm : function(button) {
		var me = this;
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要确认的发货单！');
			return;
		}
//		var msg = '即将审核“' + records[i].data['hosp_code_ref'] + '”的发货单“' + records[i].data['ship_no'] + '”，不能撤销的操作！';
//		if(records[0].data['whether_oem'] == '1') {
//			msg = '<span style = "color : #C00000; font-weight : bold;">注意此订单是OEM订单！</span><br/><br/>' + msg;
//		}
		var msg = '确定要审核以上发货单吗？';
		if(Ext.Msg.confirm('提示', msg, function(btn) { if(btn == 'yes') {
			for(var i = 0; i < records.length; i = i + 1)
			{
				if(records[i].data['confirm_flag'] == '1') {
					Ext.Msg.alert('提示','此发货单已经确认了！');
					return;
				}
				if(records[i].data['track_no'] == null) {
					Ext.Msg.alert('提示','必须要填写发货单号，才能进行审核。');
					return;
				}
				var requestConfig = {
						url : 'cassette/execProcShipConfirmAction.action',
						params : {
							id : records[i].data['ship_id'],
							code : Ext.util.Cookies.get('empSn')
							},
						method : 'POST',
						waitMsg : '数 据 载 入 中.......',
						successProperty : 'success',
						success : function(form, action) {
							Ext.Msg.alert('提示', Ext.JSON.decode(form.responseText).msg);
							me.getYhCassetteShipInfoStore().load();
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
					}
					Ext.Ajax.request(requestConfig);
			}
		}}));
	},
	
	print : function(button) {
		var me = this;
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要打印的发货单！');
			return;
		}
		
		var param = {
			reportid : '080701',
			shipid : records[0].data['ship_id']
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	
	exportExcel:function(){
		var me = this;
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要导出的发货单！');
			return;
		}
		var conditions ={
				ship_no:''
		};
		conditions.ship_no = records[0].get('ship_no');
		var json = Ext.JSON.encode(conditions);
		var fileTitle = encodeURI(encodeURI(records[0].get('hosp_code_ref')+'-药盒发货详情'));
		var url = "cassette/exportExcelCasShipDetailAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
	}
});
function sleep(delay) {
    var start = (new Date()).getTime();
    while ((new Date()).getTime() - start < delay) {
        continue;
    }
}