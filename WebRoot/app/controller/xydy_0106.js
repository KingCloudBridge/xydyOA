/**
 * 发货单
 */
Ext.define('XYDYOA.controller.xydy_0106', {
	extend : 'Ext.app.Controller',
	views : ['material.SaleOrderWin','material.SaleOrderList','material.SaleOrderDetailTempList','material.UploadAttachment','material.ShipReqForm',
	         'material.ShipReqDetailList','material.EditShipReqDetail','material.ResponseInvoice','material.ShipReqTemplate',
	         'material.ShipReqWin','material.ShipReqList','material.ShipReqDetailTempList'],
//	stores : ['MSaleOrder','MSaleOrderDetail','MShipReq','MShipReqDetail','BuyersData'],
	models : ['MSaleOrder','MSaleOrderDetail','MShipReq','MShipReqDetail','Common'],
	requires: [
	           'XYDYOA.store.MSaleOrder',
	           'XYDYOA.store.MSaleOrderDetail',
	           'XYDYOA.store.MShipReq',
	           'XYDYOA.store.MShipReqDetail',
	           'XYDYOA.store.BuyersData'
	          ],
	refs : [{
			ref : "shipReqDetailList",
			selector : "shipreqdetaillist"
		  }],
	init : function(currModulePage) {
		var me = this;
		me.shipId = -1;
		me.record;
		
		currModulePage.add(Ext.widget('shipreqdetaillist'));
		me.shipreqform = Ext.widget('shipreqform');
		currModulePage.add(me.shipreqform);

		me.saleorderwin = Ext.widget('saleorderwin');
		me.saleorderlist = me.saleorderwin.down("saleorderlist");
		me.saleorderdetailtemplist = me.saleorderwin.down("saleorderdetailtemplist");
		
		me.shipreqwin = Ext.widget('shipreqwin');
		me.shipreqlist = me.shipreqwin.down("shipreqlist");
		me.shipreqdetailtemplist = me.shipreqwin.down("shipreqdetailtemplist");
		
		me.shipreqdetailwin = Ext.widget('editshipreqdetail');
		me.templatewin = Ext.widget('shipreqtemplate');
		me.uploadwin = Ext.widget('uploadattachment');
		
		
		//弹出选择销售订单界面
		me.getShipReqDetailList().down('button[action=referenceOrder]').on('click',me.referenceOrder,me);
		//发货单预览
		me.getShipReqDetailList().down('button[action=preview]').on('click',me.preview,me);
		//上传模板文件
		me.getShipReqDetailList().down('button[action=uploadAttachment]').on('click',me.uploadAttachment,me);
		//加载右侧的详细信息
		me.getShipReqDetailList().on('select',me.loadShipReqRecord,me);
		
		//刷新按钮带条件
		me.saleorderlist.down('button[action=querySaleOrder]').on('click',me.querySaleOrder,me);
		//加载销售订单明细
		me.saleorderlist.on('select',me.selectTempRecord,me);
		//引用销售订单 同时生成发货单据
		me.saleorderlist.on('itemdblclick',me.createShipReq,me);//销售订单和发货申请临时占用状态
		//编辑数量信息
		me.getShipReqDetailList().on('itemdblclick',me.popAmountWin,me);
		//保存数量等信息
		me.shipreqdetailwin.down('button[action=save]').on('click',me.saveAmount,me);
		//修改发货模板
		me.getShipReqDetailList().down('button[action=popTemplateWin]').on('click',me.popTemplateWin,me);
		//保存修改发货模板
		me.templatewin.down('button[action=saveTemplate]').on('click',me.saveTemplate,me);
		//确认单据
		me.getShipReqDetailList().down('button[action=confrimShipReq]').on('click',me.confrimShipReq,me);
		//草稿箱
		//弹出临时发货申请单据
		me.getShipReqDetailList().down('button[action=popShipReqWin]').on('click',me.popShipReqWin,me);
		//加载临时发货明细
		me.shipreqlist.on('select',me.selectTempShipRecord,me);
		//选择临时发货单加载到主界面进行后续操作
		me.shipreqlist.on('itemdblclick',me.loadShipReq,me);
		
		//上传附件到服务器
		me.uploadwin.down('filefield[name=attachment]').on('change',me.put,me);

		this.control({});
	},
	loadShipReqRecord : function(view, record, item, index, e){
		var me = this;
		me.shipreqform.loadRecord(record);
	},
	//引用销售订单
	referenceOrder : function(button) {
		var me = this;
		me.saleorderwin.show();
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.isSave="true";//选择已经确认的销售订单 临时占用的'T'不显示
		submitValue.finishFlag = "false";//未完成
		var jsonData = Ext.JSON.encode(submitValue);
		me.saleorderlist.store.on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderlist.store.load();
	},
	//根据日期查询申请单据
	querySaleOrder : function(button) {
		var me = this;
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.isSave="true";//选择已经确认的销售订单 临时占用的'T'不显示
		submitValue.finishFlag = "false";//未完成
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load();
	},
	//加载历史单据明细
	selectTempRecord : function(view, record, item, index, e){
		var me = this;
		me.saleorderdetailtemplist.store.on('beforeload',function(store,options) {
			var new_params = { sorderId : record.get('sorder_id'),isSave:record.get('is_save')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderdetailtemplist.store.load();
	},
	//发货单预览
	preview : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		var shipId = me.shipId;
		var url = "material/createWord.action?shipId="+shipId+"&previewFlag=2&filename=/ship.docx";
		window.open("../xydyOA/" + url, "_blank");
	},
	//弹出发货申请明细编辑界面
	popAmountWin : function(button) {
		var me = this;
		var record = me.getShipReqDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改入库订单数据！');
			return;
		}
		me.shipreqdetailwin.saveOrUpdate = '1';
		me.shipreqdetailwin.down('form').loadRecord(record);
		me.shipreqdetailwin.down('form').down('numberfield[name=amount]').setValue(record.get('order_amount'));
		me.shipreqdetailwin.show();
	},
	//保存批号信息
	saveAmount : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateShipReqDetail.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getShipReqDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {shipId: me.shipId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getShipReqDetailList().store.load();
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
	//修改发货模板
	popTemplateWin : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		me.templatewin.down('form').loadRecord(me.record);
		me.templatewin.show();
	},
	//保存发货模板
	saveTemplate : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		data.ship_id = me.shipId;
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateShipReq.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getShipReqDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {shipId: me.shipId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getShipReqDetailList().store.load();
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
	confrimShipReq : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		//保存之前 检查数量是否都填写完整
		var index = me.getShipReqDetailList().store.findExact('amount',0);
		if(index>=0){
			Ext.Msg.alert('提示', '请填写数量！');
			return;
		}
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var shipId = me.shipId;
		var requestConfig = {
				clientValidation : true,
				url : 'material/saveShipReq.action',
				params : {shipId : shipId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.shipId = -1;//置为初始状态
						me.getShipReqDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {shipId: me.shipId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getShipReqDetailList().store.load();
//						var url = "material/createWord.action?shipId="+shipId+"&filename=/ship.docx";
//						window.open("../xydyOA/" + url, "_blank");
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//弹出临时发货申请界面加载临时发货申请单据
	popShipReqWin : function(button) {
		var me = this;
		me.getShipReqDetailList().store.removeAll();//先删除历史遗留数据
		me.shipreqwin.show();
		var submitValue = me.shipreqlist.down('form').getValues();
		submitValue.empCode = Ext.util.Cookies.get('empSn');
		submitValue.isSave = 'T'; //查询临时状态的发货申请
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load();
	},
	//加载临时发货申请明细
	selectTempShipRecord : function(view, record, item, index, e){
		var me = this;
		me.shipreqdetailtemplist.store.on('beforeload',function(store,options) {
			var new_params = { shipId : record.get('ship_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqdetailtemplist.store.load();
	},
	//选择临时发货申请加载到主界面进行后续操作
	loadShipReq : function(view, record, item, index, e) {
		var me = this;
		me.shipreqwin.close();
		me.shipId = record.get('ship_id');
		me.getShipReqDetailList().store.on('beforeload',function(store,options) {
			var new_params = { shipId : record.get('ship_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getShipReqDetailList().store.load();
	},
	createShipReq : function(view, record, item, index, e) {
		var me = this;
		me.saleorderwin.close();
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/createShipReq.action',
				params : {shipId : me.shipId,sorderId: record.get('sorder_id'),empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						var result = Ext.decode(response.responseText);
						me.shipId = result.shipId;
						me.getShipReqDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {shipId: me.shipId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getShipReqDetailList().store.load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//打开上传窗口
	uploadAttachment : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		me.uploadwin.show();
	},
	//上传
	put: function(button){
		var me = this;
		var shipId = me.shipId;
		var me = this,win = button.up('window'), 
		form = win.down('form');
		form.getForm().submit({
			clientValidation : true,
			url: 'material/uploadShipReq.action',
			method : 'POST',
			params : {shipId : shipId},
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '上传成功');
				me.uploadwin.close();
				me.getShipReqDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {shipId: me.shipId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getShipReqDetailList().store.load();
			},
			failure : function(form, action) {
				Ext.Msg.alert('提示', '上传失败');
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
	}
});