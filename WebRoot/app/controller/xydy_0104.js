/**
 * 订单入库
 */
Ext.define('XYDYOA.controller.xydy_0104', {
	extend : 'Ext.app.Controller',
	views : ['material.PurchaseOrderWin','material.PurchaseOrderList','material.PurchaseOrderDetailList',
	         'material.InStockDetailList','material.EditInStockDetail',
	         'material.InStockWin','material.InStockList','material.InStockDetailTempList',
	         'material.InStockQuestionList','material.EditInStockQuestion',
	         'material.InStockDeviceList','material.EditInStockDevice',
	         'material.InStockDeviceWin'],
	stores : ['MPurchaseOrder','MPurchaseOrderDetail','MInStock','MInStockDetail','MInStockQuestion','MInStockDevice'],
	models : ['MPurchaseOrder','MPurchaseOrderDetail','MInStock','MInStockDetail','MInStockQuestion','MInStockDevice'],
	refs : [{
			ref : "inStockDetailList",
			selector : "instockdetaillist"
		  },{
			ref : "inStockDeviceList",
			selector : "instockdevicelist"
		  }],
	init : function(currModulePage) {
		var me = this;
		me.inId = -1;
		currModulePage.add(Ext.widget('instockdetaillist'));
		currModulePage.add(Ext.widget('instockdevicelist'));
		
		me.panel = Ext.widget('instockdevicewin');
//		
//		currModulePage.add(me.panel);
//		me.instockdevicelist = me.panel.down("instockdevicelist");
		me.instockquestionlist = me.panel.down("instockquestionlist");
		
		me.purchaseorderwin = Ext.widget('purchaseorderwin');
		me.purchaseorderlist = me.purchaseorderwin.down("purchaseorderlist");
		
		me.instockwin = Ext.widget('instockwin');
		me.instocklist = me.instockwin.down("instocklist");
		
		me.instockdetailwin = Ext.widget('editinstockdetail');
		me.instockdevicewin = Ext.widget('editinstockdevice');
		me.instockquestionwin = Ext.widget('editinstockquestion');
		
		//引用采购订单
		me.getInStockDetailList().down('button[action=referenceOrder]').on('click',me.referenceOrder,me);
		//加载采购订单明细
		me.purchaseorderlist.on('select',me.selectRecord,me);
		//双击采购订单生成入库单
		me.purchaseorderlist.on('itemdblclick',me.createInStock,me);
		
		//弹出临时入库界面加载临时入库单据
		me.getInStockDetailList().down('button[action=queryTempInStock]').on('click',me.queryTempInStock,me);
		//加载临时入库明细
		me.instocklist.on('select',me.selectTempRecord,me);
		//选择临时入库单加载到主界面进行后续操作
		me.instockwin.down('button[action=save]').on('click',me.loadInStock,me);
		
		//弹出录入信息界面
		me.getInStockDetailList().on('itemdblclick',me.updateInStockDetail,me);
		//录入入库明细 数量 批号信息
		me.instockdetailwin.down('button[action=save]').on('click',me.saveInStockDetail,me);
		
		//确认入库
		me.getInStockDetailList().down('button[action=saveInStock]').on('click',me.saveInStock,me);
		
		//弹出临时入库界面加载临时入库单据
		me.getInStockDetailList().down('button[action=popQuestionWin]').on('click',me.popQuestionWin,me);
		//入库设备明细
		me.getInStockDeviceList().down('button[action=addInStockDevice]').on('click',me.addInStockDevice,me);
		me.getInStockDeviceList().down('button[action=delInStockDevice]').on('click',me.delInStockDevice,me);
		me.instockdevicewin.down('button[action=save]').on('click',me.saveInStockDevice,me);
		
		//入库问题记录
		me.getInStockDetailList().down('button[action=addInStockQuestion]').on('click',me.addInStockQuestion,me);
		me.getInStockDetailList().down('button[action=delInStockQuestion]').on('click',me.delInStockQuestion,me);
		me.instockquestionwin.down('button[action=save]').on('click',me.saveInStockQuestion,me);
		
		//加载设备记录
		me.getInStockDetailList().on('select',me.selectDeviceRecord,me);
		this.control({});
	},
	//引用采购订单
	referenceOrder : function(button) {
		var me = this;
		me.purchaseorderwin.show();
		var submitValue = me.purchaseorderlist.down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMPurchaseOrderStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseOrderStore().load();
	},
	//弹出录入数据界面
	updateInStockDetail : function(button) {
		var me = this;
		var record = me.getInStockDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改入库订单数据！');
			return;
		}
		me.instockdetailwin.saveOrUpdate = '1';
		me.instockdetailwin.down('form').loadRecord(record);
		me.instockdetailwin.show();
	},
	//保存数量批号效期 等信息
	saveInStockDetail : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateInStockDetail.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMInStockDetailStore().on('beforeload', function (store, options) {
			        var new_params = {inId: me.inId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getMInStockDetailStore().load();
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
	//确认入库
	saveInStock : function(button) {
		var me = this;
		if(me.inId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		//保存之前 检查数量是否都填写完整
		var index = me.getMInStockDetailStore().findExact('in_amount',0);
		if(index>=0){
			Ext.Msg.alert('提示', '请填写数量！');
			return;
		}
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/saveInStock.action',
				params : {inId : me.inId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMInStockDetailStore().on('beforeload', function (store, options) {
					        var new_params = {inId: me.inId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMInStockDetailStore().load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	
	popQuestionWin : function(button) {
		var me = this;
		me.panel.show();
		me.getMInStockQuestionStore().on('beforeload', function (store, options) {
			var new_params = {inId: me.inId};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMInStockQuestionStore().load();
	},
	//弹出临时入库界面加载临时入库单据
	queryTempInStock : function(button) {
		var me = this;
		me.instockwin.show();
		var submitValue = me.instocklist.down('form').getValues();
		submitValue.empCode = Ext.util.Cookies.get('empSn');
		submitValue.isSave = '0'; 
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMInStockStore().on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMInStockStore().load();
	},
	//加载设备和问题记录
	selectDeviceRecord : function(grid,record,index){
		var me = this;me.indexDeviceAndQuestion=index;
		me.getMInStockDeviceStore().on('beforeload',function(store,options) {
			var new_params = { inId : record.get('in_id'),sId : record.get('s_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMInStockDeviceStore().load();
	},
	//加载临时入库明细
	selectTempRecord : function(grid,record,index){
		var me = this;
		me.getMInStockDetailStore().on('beforeload',function(store,options) {
			var new_params = { inId : record.get('in_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMInStockDetailStore().load();
	},
	//双击选择临时入库单加载到主界面进行后续操作
	loadInStock : function() {
		var me = this;
		me.instockwin.close();
		var record = me.instocklist.getSelectionModel().getLastSelected();
		me.inId = record.get('in_id');
	},
	//加载采购订单明细
	selectRecord : function(grid,record,index){
		var me = this;me.index=index;
		me.getMPurchaseOrderDetailStore().on('beforeload',function(store,options) {
			var new_params = { orderId : record.get('order_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMPurchaseOrderDetailStore().load();
	},
	//双击采购订单生成入库单
	createInStock : function() {
		var me = this;
		me.purchaseorderwin.close();
		var record = me.purchaseorderlist.getSelectionModel().getLastSelected();
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/createInStock.action',
				params : {inId : me.inId,orderId: record.get('order_id'),empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						var result = Ext.decode(response.responseText);
						me.inId = result.inId;
						me.indexDeviceAndQuestion = 0;
						me.getMInStockDetailStore().on('beforeload', function (store, options) {
					        var new_params = {inId: result.inId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMInStockDetailStore().load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	addInStockDevice : function(button) {
		var me = this;
		var record = me.getInStockDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择单号数据！');
			return;
		}
		me.instockdevicewin.saveOrUpdate = '0';
		me.instockdevicewin.down('form').form.reset();
		me.instockdevicewin.show();
	},
	saveInStockDevice : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		if(win.saveOrUpdate=='0'){
			var record = me.getInStockDetailList().getSelectionModel().getLastSelected();
			if (Ext.isEmpty(record)) {
				Ext.Msg.alert('提示','请选择要修改的数据！');
				return;
			}else{
				data.in_id=record.get('in_id');
				data.s_id=record.get('s_id');
			}
		}
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/saveInStockDevice.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMInStockDetailStore().on('beforeload', function (store, options) {
			        var new_params = {inId: me.inId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getMInStockDetailStore().load();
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
	delInStockDevice : function(button) {
		var me = this;
		var record = this.getInStockDeviceList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = record.data;
			var jsonString = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'material/delInStockDevice.action',
				params : {jsonString : jsonString},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMInStockDetailStore().on('beforeload', function (store, options) {
					        var new_params = {inId: me.inId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMInStockDetailStore().load();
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
	addInStockQuestion : function(button) {
		var me = this;
		var record = me.getInStockDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择单号数据！');
			return;
		}
		me.instockquestionwin.down('form').form.reset();
		me.instockquestionwin.show();
	},
	saveInStockQuestion : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		if(win.saveOrUpdate=='0'){
			var record = me.getInStockDetailList().getSelectionModel().getLastSelected();
			if (Ext.isEmpty(record)) {
				Ext.Msg.alert('提示','请选择要修改的数据！');
				return;
			}else{
				data.in_id=record.get('in_id');
				data.s_id=record.get('s_id');
			}
		}
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/saveInStockQuestion.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMInStockDetailStore().on('beforeload', function (store, options) {
			        var new_params = {inId: me.inId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getMInStockDetailStore().load();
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
	delInStockQuestion : function(button) {
		var me = this;
		var record = this.instockquestionlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = record.data;
			var jsonString = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'material/delInStockQuestion.action',
				params : {jsonString : jsonString},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMInStockDetailStore().on('beforeload', function (store, options) {
					        var new_params = {inId: me.inId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getMInStockDetailStore().load();
					}
					if (success == false) {
						var msg = ['删除失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	}
});