/**
 * 采购申请单
 */
Ext.define('XYDYOA.controller.xydy_0101', {
	extend : 'Ext.app.Controller',
	views : ['material.PurchaseReqWin','material.PurchaseReqList','material.PurchaseReqDetailTempList',
	         'material.PurchaseReqDetailList','material.EditPurchaseReqDetail','material.SupplierList'],
	stores : ['MPurchaseReq','MPurchaseReqDetail','Supplier','DictSupplierData'],
	models : ['MPurchaseReq','MPurchaseReqDetail','Supplier','Common'],
	refs : [{
			  ref : "supplierList",
			  selector : "supplierlist"
		  },{
			  ref : "purchaseReqDetailList",
			  selector : "purchasereqdetaillist"
		  }],
	init : function(currModulePage) {
		var me = this;
		me.reqId = -1;
		currModulePage.add(Ext.widget('purchasereqdetaillist'));
		currModulePage.add(Ext.widget('supplierlist'));
		
		me.purchasereqdetailwin = Ext.widget('editpurchasereqdetail');
		me.purchasereqwin = Ext.widget('purchasereqwin');

		me.purchasereqlist = me.purchasereqwin.down("purchasereqlist");
		//确认单据
		me.getPurchaseReqDetailList().down('button[action=updatePurchaseReq]').on('click',me.updatePurchaseReq,me);
		//部门审核
		me.getPurchaseReqDetailList().down('button[action=deptConfirm]').on('click',me.deptConfirm,me);
		//生成采购订单
		me.getPurchaseReqDetailList().down('button[action=createPurchaseOrder]').on('click',me.createPurchaseOrder,me);
		//弹出选择单据界面
		me.getPurchaseReqDetailList().down('button[action=chosePurchaseReq]').on('click',me.chosePurchaseReq,me);
		//录入供货商信息
		me.getPurchaseReqDetailList().down('button[action=fillAgency]').on('click',me.fillAgency,me);
		//编辑数量
		me.getPurchaseReqDetailList().on('itemdblclick',me.editPurchaseReqAmount,me);
		//撤销单据
		me.getPurchaseReqDetailList().down('button[action=canclePurchaseOrder]').on('click',me.canclePurchaseOrder,me);
		//双击字典生成明细
		me.getSupplierList().on('itemdblclick',me.createPurchaseReq,me);
		//根据日期查询申请单据
		me.purchasereqlist.down('button[action=queryReq]').on('click',me.queryReq,me);
		me.purchasereqlist.on('select',me.selectTempPurchaseReqRecord,me);
		//选择申请单加载到主界面
		me.purchasereqwin.down('button[action=save]').on('click',me.loadPurchaseReq,me);
		//保存供货商和数量
		me.purchasereqdetailwin.down('button[action=save]').on('click',me.savePurchaseReqAgencyAndAmount,me);
		this.control({});
	},
	//双击选定哪个申请单
	loadPurchaseReq : function() {
		var me = this;
		me.purchasereqwin.close();
		var record = me.purchasereqlist.getSelectionModel().getLastSelected();
		var reqId = record.get('req_id');
		me.reqId = reqId;
		me.getMPurchaseReqDetailStore().on('beforeload', function (store, options) {
	        var new_params = {reqId: reqId};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseReqDetailStore().load();
	},
	//根据日期查询申请单据
	queryReq : function(button) {
		var me = this;
		var submitValue = me.purchasereqlist.down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMPurchaseReqStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseReqStore().load();
	},
	//加载临时发货申请明细
	selectTempPurchaseReqRecord : function(grid,record,index){
		var me = this;
		me.getMPurchaseReqDetailStore().on('beforeload',function(store,options) {
			var new_params = { reqId : record.get('req_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMPurchaseReqDetailStore().load();
	},
	//弹出选择申请单界面
	chosePurchaseReq : function(button) {
		var me = this;
		me.purchasereqwin.show();
		var submitValue = me.purchasereqlist.down('form').getValues();
		submitValue.empCode = Ext.util.Cookies.get('empSn');
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMPurchaseReqStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseReqStore().load();
	},
	//双击字典根据插入一条申请数据
	createPurchaseReq : function() {
		var me = this;
		var record = me.getSupplierList().getSelectionModel().getLastSelected();
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/createPurchaseReq.action',
				params : {supplierId: record.get('id'),reqId:me.reqId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						var result = Ext.decode(response.responseText);
						me.reqId = result.reqId;
						me.getMPurchaseReqDetailStore().on('beforeload', function (store, options) {
					        var new_params = {reqId: result.reqId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMPurchaseReqDetailStore().load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//录入编辑数量
	editPurchaseReqAmount : function() {
		var me = this;
		var record = me.getPurchaseReqDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择采购申请单据！');
			return;
		}
		var index = me.getMPurchaseReqDetailStore().findExact('is_save','2');
		if(index>=0){
			Ext.Msg.alert('提示', '订单已完成');
			return;
		}
		me.purchasereqdetailwin.down('form').down('selector').hide();
		me.purchasereqdetailwin.down('form').down('numberfield').show();
		me.purchasereqdetailwin.down('form').loadRecord(record);
		me.purchasereqdetailwin.show();
	},
	//弹出录入供货商界面
	fillAgency : function(button) {
		var me = this;
		var record = me.getPurchaseReqDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择采购申请单据！');
			return;
		}
		var index = me.getMPurchaseReqDetailStore().findExact('dept_confirm_flag','0');
		if(index>=0){
			Ext.Msg.alert('提示', '部门未审核');
			return;
		}
		me.purchasereqdetailwin.down('form').down('numberfield').hide();
		me.purchasereqdetailwin.down('form').down('selector').show();
		me.purchasereqdetailwin.down('form').loadRecord(record);
		me.purchasereqdetailwin.show();
	},
	//保存申请供应商或者数量
	savePurchaseReqAgencyAndAmount : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updatePurchaseReqDetail.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.purchasereqdetailwin.down('form').down('numberfield').setValue('');
				win.close();
				me.getMPurchaseReqDetailStore().on('beforeload', function (store, options) {
			        var new_params = {reqId: me.reqId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getMPurchaseReqDetailStore().load();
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
	//确认单据
	updatePurchaseReq : function(button) {
		var me = this;
		//保存之前 检查数量是否都填写完整
		var index = me.getMPurchaseReqDetailStore().findExact('amount','0');
		if(index>=0){
			Ext.Msg.alert('提示', '请填写数量！');
			return;
		}
		var requestConfig = {
				clientValidation : true,
				url : 'material/updatePurchaseReq.action',
				params : {reqId : me.reqId},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMPurchaseReqDetailStore().load();
					}
					if (success == false) {
						var msg = ['保存失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//部门审核
	deptConfirm : function(button) {
		var me = this;
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		if (Ext.Msg.confirm('提示', '确定要审核吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'material/confirmDept.action',
				params : {reqId : me.reqId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>审核成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMPurchaseReqDetailStore().load();
					}
					if (success == false) {
						var msg = ['审核失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	//生成采购订单
	createPurchaseOrder : function(button) {
		var me = this;
		//保存之前 检查数量是否都填写完整
		var index = me.getMPurchaseReqDetailStore().findExact('agency_name','');
		if(index>=0){
			Ext.Msg.alert('提示', '请将供应商信息补充完整');
			return;
		}
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		if (Ext.Msg.confirm('提示', '确定要生成采购订单吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'material/createPurchaseOrder.action',
				params : {reqId : me.reqId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>生成订单成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.reqId = -1;//置为初始状态
						me.getMPurchaseReqDetailStore().on('beforeload', function (store, options) {
					        var new_params = {reqId: me.reqId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMPurchaseReqDetailStore().load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	canclePurchaseOrder : function(button) {
		var me = this;
		if (me.getMPurchaseReqDetailStore().getTotalCount()==0) {
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要撤销吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'material/canclePurchaseOrder.action',
				params : {reqId : me.reqId},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>撤销成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMPurchaseReqDetailStore().load();
					}
					if (success == false) {
						var msg = ['撤销失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	}
});