/**
 * 采购订单
 */
Ext.define('XYDYOA.controller.xydy_0102', {
	extend : 'Ext.app.Controller',
	views : ['material.PurchaseOrderList','material.EditPurchaseOrder','material.UploadAttachment',
	         'material.PurchaseOrderDetailList'],
	stores : ['MPurchaseOrder','MPurchaseOrderDetail'],
	models : ['MPurchaseOrder','MPurchaseOrderDetail'],
	refs : [{
				ref : "purchaseOrderList",
				selector : "purchaseorderlist"
			  },{
				ref : "purchaseOrderDetailList",
				selector : "purchaseorderdetaillist"
			  }],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('purchaseorderlist'));
		currModulePage.add(Ext.widget('purchaseorderdetaillist'));
		
		me.view = Ext.widget('editpurchaseorder');
		me.attachmentview = Ext.widget('uploadattachment');
		//刷新按钮带条件
		me.getPurchaseOrderList().down('button[action=queryPurchaseOrder]').on('click',me.queryPurchaseOrder,me);
		//弹出录入备注窗口
		me.getPurchaseOrderList().down('button[action=updatePurchaseOrder]').on('click',me.updatePurchaseOrder,me);
		//保存采购订单备注信息
		me.view.down('button[action=save]').on('click',me.savePurchaseOrder,me);
		//加载采购申请单明细
		me.getPurchaseOrderList().on('select',me.selectRecord,me);
		//上传附件
		me.getPurchaseOrderList().down('button[action=uploadPurchaseOrderAttachment]').on('click',me.uploadPurchaseOrderAttachment,me);
		//下载附件
		me.getPurchaseOrderList().down('button[action=downLoadPurchaseOrderAttachment]').on('click',me.downLoadPurchaseOrderAttachment,me);
		
		me.attachmentview.down('filefield[name=attachment]').on('change',me.put,me);
		
		var submitValue = me.getPurchaseOrderList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMPurchaseOrderStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseOrderStore().load();
		
		this.control({});
	},
	queryPurchaseOrder : function(button) {
		var me = this;
		var submitValue = me.getPurchaseOrderList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMPurchaseOrderStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMPurchaseOrderStore().load();
	},
	selectRecord : function(grid,record,index){
		var me = this;me.index=index;
		me.getMPurchaseOrderDetailStore().on('beforeload',function(store,options) {
			var new_params = { orderId : record.get('order_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMPurchaseOrderDetailStore().load();
	},
	updatePurchaseOrder : function(button) {
		var me = this;
		var record = me.getPurchaseOrderList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	savePurchaseOrder : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updatePurchaseOrder.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMPurchaseOrderStore().load();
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
	//打开上传窗口
	uploadPurchaseOrderAttachment : function(button) {
		var me = this;
		var record = me.getPurchaseOrderList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.attachmentview.show();
	},
	//上传图片自动刷新
	put: function(button){
		var me = this;
		var record = me.getPurchaseOrderList().getSelectionModel().getLastSelected();
		var orderId = record.get('order_id');
		var me = this,win = button.up('window'), 
		form = win.down('form');
		form.getForm().submit({
			clientValidation : true,
			url: 'material/uploadPurchaseOrder.action',
			method : 'POST',
			params : {orderId : orderId},
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '上传成功');
				me.attachmentview.close();
				me.getMPurchaseOrderStore().load();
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
	},
	downLoadPurchaseOrderAttachment : function(button) {
		var me = this;
		var record = me.getPurchaseOrderList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		if (Ext.isEmpty(record.get('file_name'))) {
			Ext.Msg.alert('提示','没有要查看的附件！');
			return;
		}
		var filename = record.get('file_name');
		var url = "material/downLoadFile.action?";
		var para = "filename="+encodeURI(encodeURI(filename));
		window.open("../xydyOA/" + url+para, "_blank");
	}
});