Ext.define('XYDYOA.controller.xydy_0801', {
	extend : 'Ext.app.Controller',
	views :[ 'cassette.EditOrderInfo','cassette.CassetteOrderDetail','cassette.CassetteOrderInfo',
	         'cassette.DrugInfoList','cassette.AddCassetteOrderInfo','cassette.EditCassetteOrder',
	         'cassette.HospCasDetails','cassette.HospMachineDetailsForm',
	         'cassette.HospSendCassetteList','cassette.HospCassetteDetails',
	         'cassette.CasOrderDetails','cassette.CasOrderInfo','cassette.CasOrderDrugs',
	         'cassette.ImportExcel','cassette.EditOrderDetail','medicine.EditDruginfo','cassette.YhCassetteOrderDetailCopy','cassette.YhCassetteInvoiceNotice'],
	stores :[ 'CasOrderInfo','Public','ProjectFilterData','CassetteOrderDetail','DictYhDruginfo',
			'HospSendCassette','HospCassetteDetails' ],
	models :[ 'CasOrderInfo','Public','CassetteOrderDetail','DictYhDruginfo',
			'HospSendCassette','HospCassetteDetails','HospMachineDetails'],
	refs : [{
		ref : "CassetteOrderInfo",
		selector : "cassetteorderinfo"
		},{
		ref : "AddCassetteOrderInfo",
		 selector : "addcassetteorderinfo"
		},{
		ref : "EditCassetteOrder",
		selector : "editcassetteorder"
		},{
		ref : "EditOrderInfo",
		selector : "editorderinfo"
		},{
		ref : "CassetteOrderDetail",
		selector : "cassetteorderdetail"
		},{
		ref : "DrugInfoList",
		selector : "druginfolist"
		},{
		ref: "HospCasDetails",
		selector: "hospcasdetails"
		},{
		ref: "HospMachineDetailsForm",
		selector: "hospmachinedetailsform"
		},{
		ref: "HospCassetteDetails",
		selector: "hospcassettedetails"
		},{
		ref: "HospSendCassetteList",
		selector: "hospsendcassettelist"
		},{
		ref : "CasOrderDetails",
		selector : "casorderdetails"
		},{
		ref : "CasOrderInfo",
		selector : "casorderinfo"
		},{
		ref : "CasOrderDrugs",
		selector : "casorderdrugs"
		},{
		ref : "ImportExcel",
		selector : "importexcel"
		},{
		ref : "EditOrderDetail",
		selector : "editorderdetail"
		},{
		ref : "EditDruginfo",
		selector : "editdruginfo"
		},{
		ref : "YhCassetteOrderDetailCopy",
		selector : "yhcassetteorderdetailcopy"
		},{
		ref : "YhCassetteInvoiceNotice",
		selector : "yhcassetteinvoicenotice"
		}],
		
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('addcassetteorderinfo'));
		currModulePage.add(Ext.widget('cassetteorderinfo'));
		me.view = Ext.widget('addcassetteorderinfo');
		me.editorderdetail = Ext.widget('editorderdetail');
		me.drugView = Ext.widget('editdruginfo');
		me.showView = Ext.widget('hospcasdetails');
		me.editView = Ext.widget('editcassetteorder');
		me.showOrderView=Ext.widget('casorderdetails');
		me.machineView=Ext.widget('hospmachinedetailsform');
		me.importView = Ext.widget('importexcel');
		me.copyView = Ext.widget('yhcassetteorderdetailcopy');
		me.noticeView = Ext.widget('yhcassetteinvoicenotice');
		me.getCassetteOrderInfo().down('button[action=refresh]').on('click',me.refresh,me);
		me.getCassetteOrderInfo().down('button[action=print]').on('click',me.print,me);
		me.getCassetteOrderInfo().down('button[action=export]').on('click',me.exportOrderExcel,me);
		//生成药样订单
		me.getCassetteOrderInfo().down('button[action=createOrder]').on('click',me.createOrder,me);
		
		me.getCassetteOrderInfo().down('button[action=addCassetteOrderpInfo]').on('click',me.addorder,me);
		me.getCassetteOrderInfo().down('button[action=query]').on('click',me.query,me);
		me.getCassetteOrderInfo().down('button[action=reset]').on('click',me.reset,me);
		me.getCassetteOrderInfo().down('button[action=delCasOrderInfo]').on('click',me.del,me);
		me.getCassetteOrderInfo().down('button[action=updateCasOrder]').on('click',me.edit,me);
		me.getCassetteOrderInfo().on('itemdblclick',me.load,me);
		me.editorderdetail.down('button[action=save]').on('click',me.savedetail,me);
		
		me.getDrugInfoList().down('button[action=searchdrug]').on('click',me.searchdrug,me);
		me.getCassetteOrderInfo().down('button[action=showHospCas]').on('click',me.show,me);
		me.getCassetteOrderInfo().down('button[action=showAuthAttachment]').on('click',me.showOrder,me);
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('selector[name=hosp_name]').on('select',me.loadData,me);
		me.view.down('combo[name=cas_code]').on('select',me.selectcascode,me);
		me.view.down('radiogroup[fieldLabel=是否是付费药盒]').on('change',me.screen,me);
		me.getEditOrderInfo().down('radiogroup[fieldLabel=是否是付费药盒]').on('change',me.screen1,me);
//		me.view.down('radiogroup[name=whether_oem]').on('itemcontextmenu',me.screen,me);
//		me.getCassetteOrderDetail().on('itemcontextmenu',me.editDetail,me);
		me.getCassetteOrderDetail().on('itemdblclick',me.loadview,me);
		me.getEditCassetteOrder().down('button[action=checked]').on('click',me.checked,me);
		me.getEditCassetteOrder().down('button[action=cancelchecked]').on('click',me.cancelchecked,me);
	    //检查二次库
		me.getEditCassetteOrder().down('button[action=checkReturnStore]').on('click',me.checkReturnStore,me);		
		me.getDrugInfoList().on('itemdblclick',me.matchview,me);
		me.getDrugInfoList().down('button[action=adddrug]').on('click',me.adddrug,me);
		me.getEditCassetteOrder().down('button[action=import]').on('click',me.put,me);
		me.getEditCassetteOrder().down('button[action=del]').on('click',me.deldrug,me);
		me.getEditCassetteOrder().down('button[action=editcas]').on('click',me.editcas,me);
		me.getEditCassetteOrder().down('button[action=adddrugs]').on('click',me.adddrugs,me);
		me.getEditCassetteOrder().down('button[action=exportexcel]').on('click',me.exportexcel,me);
		me.getEditCassetteOrder().down('button[action=exportcasexcel]').on('click',me.exportcasexcel,me);
		me.getEditCassetteOrder().down('button[action=canceldetail]').on('click',me.canceldetail,me);
		me.getEditCassetteOrder().down('button[action=copy]').on('click',me.showCopyDetail,me);
//		me.getEditCassetteOrder().down('button[action=sailorder]').on('click',me.printSailOrder,me);
//		me.getEditCassetteOrder().down('button[action=kaipiao]').on('click',me.kaipiao,me);
		me.drugView.down('button[action=save]').on('click',me.savedrugs,me);
		me.copyView.down('button[action=submit]').on('click',me.copyDetail,me);
		//确定导入订单
		me.importView.down('filefield[name=excel]').on('change',me.importexcel,me);
		//确定开票
		me.noticeView.down('button[action=submit]').on('click',me.confirmkaipiao,me);
		me.getDrugInfoList().down('button[action=query]').on('click',me.match,me);
		me.getEditCassetteOrder().down('button[action=save]').on('click',me.saveform,me);
		me.getEditCassetteOrder().down('button[action=colose]').on('click',me.closecaswin,me);
		me.getCassetteOrderInfo().down('button[action=confirm]').on('click',me.affirm,me);
		me.getCassetteOrderInfo().down('button[action=cancle]').on('click',me.cancle,me);
		
		
		
		me.getCassetteOrderDetail().on('edit', me.syncShipstatus, me);
		
		me.getCasOrderDrugs().on('edit', me.syncShipstatus, me);
		me.getHospSendCassetteList().down('button[action=querySendCssetteList]').on('click',me.querySendCssetteList,me);
		me.getHospSendCassetteList().down('button[action=reset]').on('click',me.resetHospSendCas,me);
		me.getHospSendCassetteList().down('button[action=outputShipDetail]').on('click',me.outputShipDetail,me);
		this.control({});
		me.getCasOrderInfoStore().load();
		var view = me.getCassetteOrderDetail().view;
		view.on('beforerefresh', function(v) {
			v.scrollTop = v.el.dom.scrollTop;
			v.scrollHeight = v.el.dom.scrollHeight;
		});
		view.on('refresh', function(v) {
			v.el.dom.scrollTop = v.scrollTop + (v.scrollTop == 0 ? 0 : v.el.dom.scrollHeight - v.scrollHeight);
		});
//		me.getCasOrderInfoStore().on('beforeload', function (store, options) {
//			confirm_flag = me.getCassetteOrderInfo().down('combo[name=confirm_flag]').getValue();
//	        var new_params = {confirm_flag: confirm_flag};
//	        Ext.apply(store.proxy.extraParams, new_params);
//	    });
		var submitValue = me.getCassetteOrderInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCasOrderInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	checked : function(button){

		var me = this;
	
		var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var casCode=records.get('cas_code');
		var reqId = records.get('req_id');
		if (records.get('store_type')=='1'||(records.get('store_type')=='3' && records.get('whether_pay')=='1')){
			var id = Ext.JSON.encode(reqId);
			var code = Ext.JSON.encode(casCode);
			Ext.Ajax.request( {
				url : 'cassette/checkCassetteOrderDetailsAction.action',
				params: {
				id : id,
				code:code
					},
					callback: function(action, success, response){
						me.getCassetteOrderDetailStore().load();
				}	
			});	
		}else{
			Ext.Msg.alert('提示','该功能只针对于成品库或者付费二次库');
			return;
		}	
		
	},
	checkReturnStore : function(button){
		var me = this;	
		var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var casCode=records.get('cas_code');
		var reqId = records.get('req_id');
		var id = Ext.JSON.encode(reqId);
		var code = Ext.JSON.encode(casCode);		
		if (records.get('store_type')=='3' && records.get('whether_pay')=='0'){
			Ext.Ajax.request( {
				url : 'cassette/checkCassetteOrderDetailsAction.action',
				params: {
				id : id,
				code:code
					},
					callback: function(action, success, response){
						me.getCassetteOrderDetailStore().load();
				}	
			});	
		}else{
			Ext.Msg.alert('提示','该功能只针对于免费二次库');
			return;
		}
//		me.getCassetteOrderDetailStore().load();		
	},
	cancelchecked : function(button){
		var me = this;
		var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var casCode=records.get('cas_code');
		var reqId = records.get('req_id');
		var id = Ext.JSON.encode(reqId);
		var code = Ext.JSON.encode(casCode);
		if (Ext.Msg.confirm('提示', '确定要取消检查成品CAS_ID吗？', function(btn) { if (btn == 'yes') {
			Ext.Ajax.request({
				url : 'cassette/cancleCassetteOrderDetailsAction.action',
				params: {
				id : id,
				code:code
					},
				callback: function(action, success, response){
						me.getCassetteOrderDetailStore().load();
				}	
			});	
		}}));
	},
	//生成药样订单
	createOrder : function(button){
		
		var me = this;
		var  records = me.getCassetteOrderInfo().getSelectionModel().getSelection();
		if(Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择对应的订单');
			return;
		}
		if(records[0].get('order_no').length > 10){
			Ext.Msg.alert('提示','药样生成的订单不能再次生成药样订单');
			return;
		}
//		if(records[0].get('confirm_flag')==0){
//			Ext.Msg.alert('提示','只有审核通过的订单才能再次生成药样订单');
//			return;
//		}
		
		var order_no = records[0].data.order_no+'01';
		var orderinfostore = me.getCasOrderInfoStore();
		orderinfostore.filter([
		      		          {property:'order_no', value : order_no}
		      		      ]);
		if (orderinfostore.getCount()>0){
			orderinfostore.clearFilter();
////			Ext.Msg.show({
////			    title:'提示',
////			    msg: '存在已经生成的编号为'+order_no+'药样订单，是否继续？',
////			    buttons: Ext.Msg.YESNO,
////			    icon: Ext.Msg.QUESTION,
////			    fn: function(btn) {
////					if (btn === 'yes') {
////						Ext.Ajax.request(requestConfig);
////					} 
////					if(btn == no){
//////						alert("11111");
////						return;
////					}
////			     
////			    }
////			});
			Ext.Msg.alert('提示','有已经存在的该订单的药样订单，不允许重复生成');
//			orderinfostore.clearFilter();
////			me.getCasOrderInfoStore().load();
			return;
//		}else{
//			me.getCasOrderInfoStore().load();
		}
		orderinfostore.clearFilter();
		var data = records[0].data;
		delete data['prj_name'];
		delete data['hosp_name'];
		delete data['order_emp_name'];
		delete data['from_name'];
		delete data['qty'];
		var jsonData = Ext.JSON.encode(data);
		
		if (Ext.Msg.confirm('提示', '确定你选择的【'+records[0].raw[5]+'医院，订单编号为'+records[0].get('order_no')+'】要生成需要药样的订单吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
					clientValidation : true,
					url : 'cassette/createOrderAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					callback : function(options, success, response) {
						if (success == true) {
							var sign = "<span style='color:green;font-weight:bold;'>生成成功</span>";
							sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//							getDictYhDruginfoStore().load();
							me.getCasOrderInfoStore().load();
						}
						if (success == false) {
							var msg = ['生成失败！'];
							alert(msg.join(''));
						}
					}
				}
		Ext.Ajax.request(requestConfig);	
		}}));
	
		
		me.getCasOrderInfoStore().load();
	},
	//新建订单
	addorder: function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	editcas : function(button){
		var me = this;
		var record1 = me.getCassetteOrderDetail().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record1)){
			Ext.Msg.alert('提示','请选择对应的订单明细');
			return;
		}			
		delete record1.data.repeat;
		var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();	
		me.getEditOrderDetail().down('form').loadRecord(record1);
		me.editorderdetail.show();
		},
	savedetail :  function(button){
		var me=this;
		var record1 = me.getCassetteOrderDetail().getSelectionModel().getLastSelected();
		var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var submitValue = me.getEditOrderDetail().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		var data1 = record1.data;
		var casCode=records.get('cas_code');
		data1['drug_name']=null;
		delete data1['manufacture'];
		delete data1['gue_flag'];
//		data1['req_drug_name']
		var jsonData1 = Ext.JSON.encode(data1);
		Ext.Ajax.request( {
			url : 'cassette/updateCassetteOrderDetailsAction.action',
			params: {
			jsonData : jsonData,
			jsonData1: jsonData1,
			code:casCode
				},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					Ext.Msg.alert('提示','保存订单明细成功');
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getCassetteOrderDetailStore().load();
					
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
		me.editorderdetail.close();
		
	},
	//修改订单
	edit : function(button) {
		var me = this;
		
		me.view.setTitle('<span class="commoncss">修改药盒订单</span>');
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要修改的数据！');
					return;
			}
		if(record.get('form_emp') != Ext.util.Cookies.get('empSn') && Ext.util.Cookies.get('empSn') !='00069'){
			Ext.Msg.alert('提示','您没有权限修改此订单！');
			return;
		}
		if(record.data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已完成的订单不能被更改！');
			return;
		}
		if(record.data['store_type'] == '3' && record.data['whether_pay'] == '0' ) {
			me.editView.setTitle('<span class="commoncss">修改药盒订单&nbsp;&nbsp;&nbsp;&nbsp;出库类型：二次库</span>');
		}else{
			me.editView.setTitle('<span class="commoncss">修改药盒订单&nbsp;&nbsp;&nbsp;&nbsp;出库类型：成品库</span>');
		}
		var req_id = record.get('req_id');
		var casCode=record.get('cas_code');
		
		me.getCassetteOrderDetailStore().on('beforeload',function(store,options) {
			var new_params = { id : req_id,
					code:casCode};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.editView.down('button[action=checked]').disabled=true;
		me.editView.down('button[action=checkReturnStore]').disabled=true;
		if(record.data['store_type'] == '3') {
			me.editView.down('button[action=checkReturnStore]').disabled=false;
		}else{
			me.editView.down('button[action=checked]').disabled=false;
		}
		me.editView.show();
		me.getCassetteOrderDetailStore().load();		
	},
	load : function(grid, record) {
		var me = this;
		var typeName;
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		if(record.get('form_emp') != Ext.util.Cookies.get('empSn') && Ext.util.Cookies.get('empSn') !='00069'){
			Ext.Msg.alert('提示','您没有权限修改此订单！');
			return;
		}
		if(record.data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已完成的订单不能被更改！');
			return;
		}
		if(record.data['store_type'] == '3' && record.data['whether_pay'] == '0' ) {
			me.editView.setTitle('<span class="commoncss">修改药盒订单&nbsp;&nbsp;&nbsp;&nbsp;出库类型：二次库</span>');
		}else{
			me.editView.setTitle('<span class="commoncss">修改药盒订单&nbsp;&nbsp;&nbsp;&nbsp;出库类型：成品库</span>');
		}
		var req_id = record.get('req_id');
		
		me.getCassetteOrderDetailStore().on('beforeload',function(store,options) {
			var new_params = { id : req_id};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		
		me.getEditOrderInfo().down('form').loadRecord(record);
		me.editView.show();
		me.getCassetteOrderDetailStore().load();
	},
	//药品数据库筛选加载
	searchdrug : function(button){
		var me = this;
		var yp_name = me.getDrugInfoList().down('textfield[name=drug_code_ref]').getValue();
		var list = {"yp_name":yp_name};
		var new_params = {jsonString : Ext.JSON.encode(list)};
		
//		var jsonString = {jsonString:yp_name};
		me.getDictYhDruginfoStore().on('beforeload',function(store,options) {
			Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictYhDruginfoStore().load();
	},
	//刷新页面
	refresh : function(button) {
		var me = this;		
		me.getCassetteOrderInfo().down('form').getForm().reset();
		var submitValue = me.getCassetteOrderInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCasOrderInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCasOrderInfoStore().load();
	},
	//查询
	query : function(button){
		var me=this;
		var submitValue = me.getCassetteOrderInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCasOrderInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCasOrderInfoStore().load();
	},
	//重置查询数据
	reset : function(button) {
		var me = this;
		me.getCassetteOrderInfo().down('form').getForm().reset();
		me.getCassetteOrderInfo().down('combo[name=order_status]').clearValue();
	},
	resetHospSendCas : function(button) {
		var me = this;
		me.getHospSendCassetteList().down('form').getForm().reset();
	},
	//根据oem项目填写不同的时间
	screen : function(button){
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		if(data.whether_pay == '1'){
			me.view.down('displayfield[name=store_type_name]').setValue('出库类型：新品库');
		}else if(data.whether_pay == '0' && data.store_type == '3'){
			me.view.down('displayfield[name=store_type_name]').setValue('出库类型：二次库');
		}
	},
	screen1 : function(button){
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		if(data.whether_oem == '1'){
			me.getEditOrderInfo().down('datefield[name=plan_ship_date]').setValue(new Date(GetDateStr(15)));
			data.plan_ship_date.setValue(new Date(GetDateStr(15)));
		}else{
//			var store_type = me.view.down('hidden[name=store_type]').getValue;
			me.getEditOrderInfo().down('datefield[name=plan_ship_date]').setValue(new Date(GetDateStr(7)));
		}
	},
	//保存药盒订单
	save:  function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		delete data['hosp_name'];
		delete data['code'];
		delete data['order_emp_name'];
		delete data['prj_name'];
		data['form_emp']=Ext.util.Cookies.get('empSn')
		//确定类型
		if (data.store_type== '3' && data.whether_pay == '1'){
			data.store_type = '1';
		}
		var jsonData = Ext.JSON.encode(data);
//		var form_emp=Ext.util.Cookies.get('empSn');
		form.getForm().submit({
			clientValidation: true,
			url: 'cassette/saveCassetteOrderInfoAction.action',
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
				me.getCasOrderInfoStore().load();
			},
			failure : function(form, action) {
			var msg = Ext.decode(action.response.responseText);
			if (msg.message != ''){
				Ext.Msg.alert('提示', msg.message);
			}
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
		//根据医院筛选医院项目
	loadData :　function(){
		var me=this;
		var hospid = me.view.down('selector[name=hosp_name]').hiddenEl.getValue();
		var agencystore=me.getProjectFilterDataStore();
		agencystore.clearFilter();
		agencystore.filter('d_code', hospid);
		me.view.down('selector[name=prj_name]').store = agencystore;
		Ext.Ajax.request({
			url : 'cassette/getHospCasAmountOutNumberAction.action',
			params: {
			jsonString : hospid
			},
			method : 'GET',
			waitMsg : '数 据 载 入 中.......',
			callback : function(options, success, response) {
				var msg = Ext.decode(response.responseText);
				if (msg.msg != undefined && msg.msg.length == 12){
					Ext.Msg.alert('提示', '<span style = "color : #C00000; font-weight : bold;">该医院药盒数量已达上限！</span>');
					me.view.down('displayfield[name=store_type_name]').setValue('出库类型：二次库');
					me.view.down('hidden[name=store_type]').setValue('3');
				}else if(msg.msg != undefined){
					if (msg.msg != ''){
						Ext.Msg.alert('提示', msg.msg);
					}
					me.view.down('displayfield[name=store_type_name]').setValue('出库类型：新品库');
					me.view.down('hidden[name=store_type]').setValue('1');	
				}
			}
		});
	},
	//选择药盒颜色
	selectcascode:function(){
		var me = this;
		var cascode = me.view.down('combo[name=cas_code]').getValue();
		if (cascode == 'Z'){
			me.view.down('hidden[name=store_type]').setValue('1');
			me.view.down('displayfield[name=store_type_name]').setValue('出库类型：新品库');
		}else{
			var hospid = me.view.down('selector[name=hosp_name]').hiddenEl.getValue();
			var agencystore=me.getProjectFilterDataStore();
			agencystore.clearFilter();
			agencystore.filter('d_code', hospid);
			me.view.down('selector[name=prj_name]').store = agencystore;
			Ext.Ajax.request({
				url : 'cassette/getHospCasAmountOutNumberAction.action',
				params: {
				jsonString : hospid
				},
				method : 'GET',
				waitMsg : '数 据 载 入 中.......',
				callback : function(options, success, response) {
					var msg = Ext.decode(response.responseText);
					if (msg.msg != undefined && msg.msg.length == 12){
						me.view.down('displayfield[name=store_type_name]').setValue('出库类型：二次库');
						me.view.down('hidden[name=store_type]').setValue('3');
					}else if(msg.msg != undefined){
						me.view.down('displayfield[name=store_type_name]').setValue('出库类型：新品库');
						me.view.down('hidden[name=store_type]').setValue('1');	
					}
				}
			});
		}
	},
	//删除药盒订单
	del: function(button) {
			var me = this, records = me.getCassetteOrderInfo().getSelectionModel().getSelection();
			if(records[0].data['form_emp'] != Ext.util.Cookies.get('empSn') && Ext.util.Cookies.get('empSn') !='00069'){
				Ext.Msg.alert('提示','您没有权限删除此订单！');
				return;
			}
			if (Ext.isEmpty(records)){
				Ext.Msg.alert('提示','请选择要删除的数据！');
				return;
			}
			if(records[0].data['confirm_flag'] == '1') {
				Ext.Msg.alert('提示','已确认的订单不能被删除！');
				return;
			}
			var data = records[0].data;
			delete data['prj_name'];
			delete data['hosp_name'];
			delete data['order_emp_name'];
			delete data['from_name'];
			delete data['qty'];
			var jsonData = Ext.JSON.encode(data);
			
			if (Ext.Msg.confirm('提示', '确定你选择的【'+records[0].raw[5]+'医院，订单编号为'+records[0].get('order_no')+'】数据要删除吗？', function(btn) { if (btn == 'yes') {
				var requestConfig = {
				clientValidation : true,
				url : 'cassette/delcassetteOrderInfoAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getCasOrderInfoStore().remove(records);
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
	//双击匹配药品名
	loadview: function(grid,record){
			var me = this;
			record = me.getCassetteOrderDetail().getSelectionModel().getLastSelected();
			var data = record.data.req_drug_name;
			me.getDrugInfoList().down('textfield[name=drug_code_ref]').setValue(data);
			me.searchdrug();
		},
		
	//医院药盒详情	
	show: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">医院药盒详情</span>');
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要查看的数据！');
					return;
			}
		var hosp_code = record.get('hosp_code');
		var para={ "hosp_code":hosp_code};
		Ext.Ajax.request( {
			url : 'cassette/getHospMachineDetailsAction.action',
			params: {jsonString : Ext.JSON.encode(para)},
			callback : function(option, success, response) {
				var jsonData = Ext.JSON.encode(response.responseText);
				var resultHosp = Ext.decode(response.responseText).result[0];

				if(resultHosp!=null){
					me.getHospMachineDetailsForm().down('displayfield[name=cas_code]').setValue(resultHosp[0]);
					me.getHospMachineDetailsForm().down('displayfield[name=machine_type]').setValue(resultHosp[1]);
					if(resultHosp[2]==null){
						me.getHospMachineDetailsForm().down('displayfield[name=machine_qty]').setValue('0台');
					}else{
						me.getHospMachineDetailsForm().down('displayfield[name=machine_qty]').setValue(resultHosp[2]+'台');
					}
					me.getHospMachineDetailsForm().down('displayfield[name=name]').setValue(resultHosp[3]);
					me.getHospMachineDetailsForm().down('displayfield[name=agency_code]').setValue(resultHosp[4]);
					me.getHospMachineDetailsForm().down('displayfield[name=first_ship_date]').setValue(resultHosp[5]);
					me.getHospMachineDetailsForm().down('displayfield[name=last_ship_date]').setValue(resultHosp[6]);
				}
				else{
					var noData='';
					me.getHospMachineDetailsForm().down('displayfield[name=cas_code]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=machine_type]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=machine_qty]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=name]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=agency_code]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=first_ship_date]').setValue(noData);
					me.getHospMachineDetailsForm().down('displayfield[name=last_ship_date]').setValue(noData);
				}
			}
		});
		
		me.getHospCassetteDetailsStore().on('beforeload',function(store,options) {
			var new_params = { hosp_code : hosp_code};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		
		me.getHospSendCassetteList().down('form').form.reset();
		me.getHospSendCassetteStore().on('beforeload',function(store,options) {
			var new_params = { hosp_code : hosp_code};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getHospCassetteDetailsStore().load();
		me.getHospSendCassetteStore().load();
		var hrecord = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		me.getHospMachineDetailsForm().down('displayfield[name=agency_name]').setValue(hrecord.data.hosp_name);
		me.showView.show();
			
		},
	//医院已发药盒
	querySendCssetteList : function(button){
		var me=this;
		var submitValue = me.getHospSendCassetteList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var hosp_code = record.get('hosp_code');
		me.getHospSendCassetteStore().on('beforeload', function (store, options) {
			var date_start = me.getHospSendCassetteList().down('datefield[name=date_start]').getValue();
			var date_end = me.getHospSendCassetteList().down('datefield[name=date_end]').getValue();
			var new_params = {
					date_start : date_start,
					date_end: date_end,
					hosp_code: hosp_code
			};
			Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getHospSendCassetteStore().load();
	},
	//导出发货明细
	outputShipDetail : function(){
		var me=this;
		var submitValue = me.getHospSendCassetteList().down('form').getValues();
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		var hosp_code = record.get('hosp_code');
		submitValue.hosp_code = hosp_code;
		var jsonData = Ext.JSON.encode(submitValue);
		
		var fileTitle = encodeURI(encodeURI('发货明细'));
		var url = "cassette/exportExcelShipDetailAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + jsonData;
		window.open("../xydyOA/" + url + para, "_blank");	
	},
	//订单详情
	showOrder : function(button) {
		var me = this;
		record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要查看的数据！');
					return;
			}
		var machine_qty=record.get('machine_qty');
		var req_id = record.get('req_id');
		var order_no = record.get('order_no');
		var para={ "req_id":req_id,
				   "order_no":order_no
		};
		Ext.Ajax.request( {
			url : 'cassette/getOrderDetailAction.action',
			params: {jsonString : Ext.JSON.encode(para)},
			callback : function(option, success, response) {
				var jsonData = Ext.JSON.encode(response.responseText);
				var resultHosp = Ext.decode(response.responseText).result[0];

				if(resultHosp!=null){
					me.getCasOrderInfo().down('displayfield[name=form_emp]').setValue(resultHosp[0]);
				}
				else{
					var noData='';
					me.getCasOrderInfo().down('displayfield[name=form_emp]').setValue(noData);
				}
			}
		});
		me.getCassetteOrderDetailStore().on('beforeload',function(store,options) {
			var new_params = { id : req_id};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCasOrderInfo().down('form').loadRecord(record);
		if(machine_qty!=null){
			me.getCasOrderInfo().down('displayfield[name=machine_qty]').setValue(machine_qty+'台');
		}
		var order_type=record.get('order_type');
		if(order_type==0){
			me.getCasOrderInfo().down('displayfield[name=order_type]').setValue('首批');
		}
		else if(order_type==1){
			me.getCasOrderInfo().down('displayfield[name=order_type]').setValue('增订');
		}
		me.showOrderView.show();
		me.getCassetteOrderDetailStore().load();
		
	},	
	//导入药盒订单
	put: function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			var whetherPay = record.get('whether_pay');
			if (whetherPay == '0'){
				me.importView.down('form').form.findField('cas_price').setValue(0);
			}
			me.importView.down('form').form.findField('whether_pay').setValue(whetherPay);
			me.importView.show();
		},
	//确定导入
	importexcel : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var cas_price = '';
			var data = form.getValues();
			record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			var reqId = record.get('req_id');
			var casCode = record.get('cas_code');
//			var jsonData = record.get('whether_pay');
//			var casPrice = Ext.getCmp('cas_price').getValue();
			var jsonData = Ext.JSON.encode(data);
			
			form.getForm().submit({
				clientValidation : true,
				url : 'cassette/saveExcelAction.action',
				params : {
					jsonString : jsonData,
					id : reqId,
					code:casCode
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//					var reqId = Ext.JSON.decode(action.response.responseText).reqId;
					
//					me.casetteorderdetailview.down('hiddenfield[name=req_id]').setValue(reqId);
					me.getCassetteOrderDetailStore().on('beforeload', function (store, options) {
				        var new_params = {reqId: reqId};
				        Ext.apply(store.proxy.extraParams, new_params);
				    });
					
					Ext.Msg.alert('提示', '导入成功');
					me.getImportExcel().close();
					me.getCassetteOrderDetailStore().load();	
				},
				failure : function(form, action) {
					Ext.Msg.alert('提示', '导入失败');
					me.getImportExcel().close();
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
	//选择匹配药品
	match : function(button){
			var me = this;
			record = me.getDrugInfoList().getSelectionModel().getLastSelected();
			if (Ext.isEmpty(record)) {
				 Ext.Msg.alert('提示','请选择要匹配的药品！');
				 return;
				}
			me.matchview();
		},
		//双击从药品数据库中匹配药品
		matchview: function(grid,record){
			var me = this;
			var record1 = me.getCassetteOrderDetail().getSelectionModel().getLastSelected();
			var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			if(Ext.isEmpty(record1)){
				Ext.Msg.alert('提示','请选择对应的订单明细');
				return;
			}				
			record = me.getDrugInfoList().getSelectionModel().getLastSelected();
			var data = record.data;
			var data1 = record1.data;
			var casCode=records.get('cas_code');
			data1['drug_name']=null;
			delete data1['manufacture'];
			delete data1['repeat'];
			delete data1['gue_flag'];
//			data1['req_drug_name']
			var jsonData = Ext.JSON.encode(data);
			var jsonData1 = Ext.JSON.encode(data1);
			Ext.Ajax.request( {
				url : 'cassette/updateCassetteOrderDetailsAction.action',
				params: {
				jsonData : jsonData,
				jsonData1: jsonData1,
				code:casCode
					}
			});	
//			grid.getSelectionModel().selectFirstRow();
			me.getCassetteOrderDetailStore().load();
			},
		adddrug : function(button){
				var me = this;
				record = me.getDrugInfoList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					 Ext.Msg.alert('提示','请选择要添加的药品！');
					 return;
				}
				var data = record.data;
				var jsonData = Ext.JSON.encode(data);
				var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
				var reqId = records.get('req_id');
				var casCode=records.get('cas_code');
//				var storeObj=gridObj.getStore();
//				var recordObj=storeObj.getAt(1);
//				var cod = me.getCassetteOrderDetail();
//				var bianhao = cod.getStore().getAt(4);//获取store中的第几行
				var st= me.getCassetteOrderDetailStore();
//				st.collect('drug_code',true,true);//获取一列的数据（去除重复的）
//				getCount()
				Ext.Ajax.request({
					url : 'cassette/addCassetteOrderDetailAction.action',
					params: {
					jsonData : jsonData,
					id : reqId,
					code:casCode
					},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					callback : function(options, success, response) {
						if (success == true) {
							var sign = "<span style='color:green;font-weight:bold;'>添加成功</span>";
							sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
							
							me.getCassetteOrderDetailStore().load();
							
						}
						if (success == false) {
							var msg = ['添加失败！'];
							alert(msg.join(''));
						}
					}
				});
			},
		deldrug : function(button){
			var me = this;
			record = me.getCassetteOrderDetail().getSelectionModel().getSelection();
			var records = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			var reqId = records.get('req_id');
			if (Ext.isEmpty(record)) {
				 Ext.Msg.alert('提示','请选择要删除的药品！');
				 return;
				}
			var ids = '';
			for(var i = 0; i < record.length; i = i + 1)
			{
				if(record[i].data.cas_id != null){
					Ext.Msg.alert('提示','您选择要删除的药盒有已生成的CASID,请先取消匹配再删除！');
					return;
				}
				var index = me.getCassetteOrderDetailStore().findExact('item_id',record[i].data['item_id']);
				
					ids += record[i].data.item_id + ' ';
				
			}
//			var data = record.data;
//			delete data['manufacture'];
//			var jsonData = Ext.JSON.encode(data);
			if (Ext.Msg.confirm('提示', '确定你选择的【'+record.length+'】条数据要删除吗？', function(btn) { if (btn == 'yes') {
				var requestConfig = {
				clientValidation : true,
				url : 'cassette/delCassetteOrderDetailAction.action',
				params : {jsonString : ids,id : reqId},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						Ext.Msg.alert('提示', '删除成功');
						me.getCassetteOrderDetailStore().load();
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
		saveform : function(button){
			var me = this, win = button.up('window');
			form = win.down('form');
			var data = form.getValues();
			delete data['hosp_name'];
			delete data['code'];
			delete data['order_emp_name'];
			delete data['prj_name'];
			var order_emp = data.order_emp[1];
			if (order_emp == ""){
				order_emp = data.order_emp[0];
			}
			delete data['order_emp'];
			data['order_emp'] = order_emp;
			var jsonData = Ext.JSON.encode(data);
			form.getForm().submit({
				clientValidation: true,
				url: 'cassette/updateCassetteOrderInfoAction.action',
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
					me.getCasOrderInfoStore().load();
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
		syncShipstatus : function(editor, table, td, cellIndex, record, tr, rowIndex, e) {
			var me = this;
			var cassette = table.record;
			if(cassette.data.vane == null && cassette.data.cas_result != "2"){
				Ext.Msg.alert('提示', '请先匹配再修改药盒处理结果！');
				return;
			};
			delete cassette.data['manufacture'];
			delete cassette.data['repeat'];
			delete cassette.data['gue_flag'];
			var jsonData = Ext.JSON.encode(cassette.data);
			var requestConfig = {
				clientValidation : true,
				url : 'cassette/updateCassetteOrderDetailAction.action',
				params : {
					jsonString : jsonData
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getCassetteOrderDetailStore().load();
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
		closecaswin : function(button) {
			var me = this;
			
			me.getEditCassetteOrder().close();
		},
	affirm: function(button) {
			var me = this;
			var record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();			
			var storeType = record.get('store_type');
			if (storeType == '3'){
				storeType = '二次库';
			}else{
				storeType = '成品库';
			}				
			if(Ext.isEmpty(record)){
					Ext.Msg.alert('提示','请选择要确认的订单！');
					return;
				};		
				if (Ext.Msg.confirm('提示	出库类型：'+storeType, '确定医院是【'+record.get('hosp_name')+'】订单编号为【'+record.get('order_no')+'】的订单要确认吗   ？', function(btn){if (btn == 'yes') {
					Ext.Ajax.request( {
						url : 'cassette/confirmAction.action',
						params: {
						req_id:record.get('req_id'),
						emp_id:Ext.util.Cookies.get('empSn')
							},
						callback : function(option, success, response) {
							var flag = Ext.decode(response.responseText).result[0][0];
							var flag_content = Ext.decode(response.responseText).result[0][1];
							if (success) {
								
									Ext.Msg.alert('提示', flag_content);
								
								me.getCasOrderInfoStore().load();
							}
						}
					});
				}}));
		},
		//訂單明細取消審核
		canceldetail : function(button){

			var me = this;
			var record = me.getCassetteOrderDetail().getSelectionModel().getLastSelected();
			if(Ext.isEmpty(record)){
					Ext.Msg.alert('提示','请选择要取消匹配的订单詳情！');
					return;
			};
				if (Ext.Msg.confirm('提示', '确定选择的数据要取消匹配吗 ？',
						function
						(btn) {
							if (btn == 'yes') {
								Ext.Ajax.request( {
									url : 'cassette/cancleDetailAction.action',
									params: {
									req_id:record.get('req_id'),
									id:record.get('item_id')
										},
									callback : function(option, success, response) {
										var flag = Ext.decode(response.responseText).result[0][0][0];
										var flag_content = Ext.decode(response.responseText).result[0][1];
										if (success) {
												
												Ext.Msg.alert('提示', flag_content);
											
											me.getCassetteOrderDetailStore().load();
										}
									}
								});
							}
						})) {}
		
		},
		//订单作废
		cancle : function(button){
			var me = this;
			var record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			if(Ext.isEmpty(record)){
					Ext.Msg.alert('提示','请选择要取消审核的订单！');
					return;
			};
				if (Ext.Msg.confirm('提示', '确定选择的订单要取消审核吗   ？',
						function
						(btn) {
							if (btn == 'yes') {
								Ext.Ajax.request( {
									url : 'cassette/cancleAction.action',
									params: {
									req_id:record.get('req_id'),
									emp_id:Ext.util.Cookies.get('empSn')
										},
									callback : function(option, success, response) {
										var flag = Ext.decode(response.responseText).result[0][0][0];
										var flag_content = Ext.decode(response.responseText).result[0][1];
										if (success) {
												
												Ext.Msg.alert('提示', flag_content);
											
											me.getCasOrderInfoStore().load();
										}
									}
								});
							}
						})) {}
		},
		check:function(button){
			var me = this;
			var record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			var asm_id=record.get('req_id');
			var requestConfig = {
					clientValidation : true,
					url : 'cassette/ckeckOrderDetailAction.action',
					params : {
						id : asm_id
						},
					method : 'POST',
					callback : function(option, success, response) {
						var flag = Ext.decode(response.responseText).result[0][0][0];
						if (success) {
							me.getCasOrderInfoStore().load();
						}
					}
				}
			me.getCassetteOrderDetailStore().load();
		},
		//打印订单
		print : function(button) {
			var me = this;
			var records = me.getCassetteOrderInfo().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)) {
				Ext.Msg.alert('提示','请选择要打印的订单！');
				return;
			}
			
			var param = {
				reportid : '080101',
				reqId : records[0].data['req_id']
			};
			
			var url = 'reportprint/toPrintAction.action';
			var para = '&paramJson=' + Ext.JSON.encode(param);
			window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
		},
		
		adddrugs: function(button) {
			var me = this;
			me.drugView.setTitle('<span class="commoncss">添加药品信息</span>');
//			me.view.saveOrUpdate = '0';
			me.drugView.down('form').form.reset();
			me.drugView.down('selector[name=source_hosp]').setReadOnly(false);
			me.drugView.down('selector[name=source_hosp]').setFieldStyle('color:black;background:white;');
			Ext.Ajax.request( {
				url : 'medicine/queryyhparttypeidAction.action',
				callback : function(option, success, response) {
					if (success) {
//						me.view.down('hidden[name=drug_code]').setValue(Ext.decode(response.responseText).id);
						me.drugView.down('textfield[name=pharm_code]').setValue(parseInt(Ext.decode(response.responseText).id)+90000);
					}
				}
			});
			me.drugView.show();
		},
		
		//导出订单明细
		exportexcel : function(){
			var me = this,record = me.getCassetteOrderInfo().getSelectionModel().getSelection();						
			var reqid = record[0].get('req_id');
			var json = Ext.JSON.encode(reqid);
			
			var fileTitle = encodeURI(encodeURI(record[0].get('hosp_name')+'-订单明细'));
			var url = "cassette/exportExcelOrderAction.action?";
			var para = "id="+fileTitle+"&jsonString=" + json;
			window.open("../xydyOA/" + url + para, "_blank");	
		},
		//成品标签导出
		exportcasexcel : function(){

			var me = this,record = me.getCassetteOrderInfo().getSelectionModel().getSelection();						
			var reqid = record[0].get('req_id');
			var json = Ext.JSON.encode(reqid);
			
			var fileTitle = encodeURI(encodeURI('成品标签表'));
			var url = "cassette/exportCasExcelOrderAction.action?";
			var para = "id="+fileTitle+"&jsonString=" + json;
			window.open("../xydyOA/" + url + para, "_blank");	
		
		},
		//订单复制
		showCopyDetail : function(){
			var me = this,record = me.getCassetteOrderInfo().getSelectionModel().getSelection();
			var order_no = record[0].get('order_no');
			var cas_code = record[0].get('cas_code');
			me.copyView.down('textfield[name=cas_code]').setValue(cas_code);
			me.copyView.show();
		},
		//确定复制
		copyDetail : function(button){
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				var orderNo =  data.order_no;
				var casCode = data.cas_code;
				var newReqId = me.getEditOrderInfo().down('hidden[name=req_id]').getValue();
				Ext.Ajax.request( {
					url : 'cassette/execCasOrderDetailCopyAction.action',
					params: {
							order_no:orderNo,
							cas_code:casCode,
							req_id:newReqId
						},
					callback : function(option, success, response) {
						var flag = Ext.decode(response.responseText).result[0][0];
						var flag_content = Ext.decode(response.responseText).result[0][1];
						if (success) {
							Ext.Msg.alert('提示', flag_content);
							me.copyView.close();
							me.getCassetteOrderDetailStore().load();
						}
					}
				});
			},
		//保存
		savedrugs: function(button){
			var me = this, win = button.up('window');
			form = win.down('form');
			var data = form.getValues();
			delete data['hosp_code'];
			delete data['vane_code'];
			delete data['manufacture_name'];
			var jsonData = Ext.JSON.encode(data);
			var yh_drug_empname = Ext.util.Cookies.get('empName');
			form.getForm().submit({
				clientValidation: true,
				url:'medicine/saveyhdruginfoAction.action',
				params: {
					jsonString : jsonData,
					yhDrugLogEmpname : yh_drug_empname
				},
				method: 'POST',
				waitMsg: '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					win.close();
					me.getDictYhDruginfoStore().load();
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
		//导出药盒订单
		exportOrderExcel:function(){
			var me = this;
			var conditions = me.getCassetteOrderInfo().down('form').getValues();
			var json = Ext.JSON.encode(conditions);
			var url = "cassette/exportExcelCasOrderInfoAction.action?";
			var fileTitle = encodeURI(encodeURI('药盒订单汇总'));
			var para = "id="+fileTitle+"&jsonString=" + json;
			window.open("../xydyOA/" + url + para, "_blank");
		},
		kaipiao:function(){
			var me = this;
			var record = me.getCassetteOrderInfo().getSelectionModel().getLastSelected();
			var order_no = record.get('order_no');
			var final_user = record.get('hosp_name');
			me.getYhCassetteInvoiceNotice().down('textfield[name=order_no]').setValue(order_no);
			me.getYhCassetteInvoiceNotice().down('textfield[name=final_user]').setValue(final_user);
			me.noticeView.show();
		},
		//确认开票信息
		confirmkaipiao : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var data = form.getValues();
			var jsonData = Ext.JSON.encode(data);
			var orderNo =  data.order_no;
			form.getForm().submit({
				clientValidation: true,
				url : 'cassette/saveCasInvoiceNoticeAction.action',
				params: {
					jsonString:jsonData
				},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					Ext.Msg.alert('提示', '保存成功！');
//					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
//					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.noticeView.close();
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
		//打印订单
		printSailOrder:function(button){
			var me = this;
			var records = me.getCassetteOrderInfo().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)) {
				Ext.Msg.alert('提示','请选择要打印的订单！');
				return;
			}
			
			var param = {
				reportid : '080103',
				reqId : 7416
			};
			
			var url = 'reportprint/toPrintAction.action';
			var para = '&paramJson=' + Ext.JSON.encode(param);
			window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
		}		
	});
//格式化添加天数
function GetDateStr(AddDayCount) {
    var dd = new Date();
    dd.setDate(dd.getDate()+AddDayCount);//获取AddDayCount天前的日期
    dd.format = 'Y-m-d H:i:s';
	return dd;
}
