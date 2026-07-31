/**
 * 发货统计
 */
Ext.define('XYDYOA.controller.xydy_0111', {
	extend : 'Ext.app.Controller',
	views : ['material.UploadAttachment','material.EditOutStockDetail','material.ShipReqForm',
	         'material.ShipReqFeedBack','material.EditExpress',
	         'material.ShipReqList','material.ShipReqDetailTempList'],
//	stores : ['MShipReq','MShipReqDetail'],
	models : ['MShipReq','MShipReqDetail'],
	requires: [
	           'XYDYOA.store.MShipReq',
	           'XYDYOA.store.MShipReqDetail'
	          ],
	refs : [],
	init : function(currModulePage) {
		var me = this;
		me.index = 0;
		me.shipreqlist = Ext.widget('shipreqlist');
		me.shipreqdetailtemplist = Ext.widget('shipreqdetailtemplist');
		me.shipreqform = Ext.widget('shipreqform');
		
		currModulePage.add(me.shipreqlist);
		currModulePage.add(me.shipreqdetailtemplist);
		currModulePage.add(me.shipreqform);
	
		me.feedbackwin = Ext.widget('shipreqfeedback');
		me.uploadwin = Ext.widget('uploadattachment');
		me.outstockdetailwin = Ext.widget('editoutstockdetail');
		
		me.expresswin = Ext.widget('editexpress');
		

		//刷新按钮带条件
		me.shipreqlist.down('button[action=refresh]').on('click',me.queryShipReq,me);
		//索引定位
		me.shipreqlist.on('select',me.selectDetailRecord,me);
		//编辑批号信息
		me.shipreqdetailtemplist.on('itemdblclick',me.popLotNoWin,me);
		//保存批号
		me.outstockdetailwin.down('button[action=saveShipReqLotNo]').on('click',me.saveShipReqLotNo,me);
		//设置物流公司
		me.shipreqlist.down('button[action=setExpress]').on('click',me.setExpress,me);
		
		//上传签收单
		me.shipreqlist.down('button[action=uploadOutStock]').on('click',me.uploadOutStock,me);
		//上传附件到服务器
		me.uploadwin.down('filefield[name=attachment]').on('change',me.put,me);
		//查看签收单
		me.shipreqlist.down('button[action=showShipReqAttachMent]').on('click',me.showShipReqAttachMent,me);
		
		//录入物流信息
		me.shipreqlist.down('button[action=popMemoWin]').on('click',me.popMemoWin,me);
		//保存物流信息
		me.feedbackwin.down('button[action=saveFeedBack]').on('click',me.saveFeedBack,me);
		
		//选择物流公司
		me.shipreqlist.on('itemdblclick',me.popExpressWin,me);
		me.expresswin.down('button[action=save]').on('click',me.saveExpress,me);
		
		currModulePage.on('activate',me.onActivate,me);
		
		this.control({});
	},
	
	onActivate : function(){
		var me = this;
		var submitValue = me.shipreqlist.down('form').getValues();
		submitValue.isSave = '2'; //查询发货申请状态为发货完成的单据
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load({
		    scope: this,
		    callback: function(records, operation, success) {
				var result=0;
				records.forEach(function(record){
					result+=record.get('total_money');
				});
				me.shipreqlist.down('button[name=total_money]').setText("<span style='color:red;font-size:18px;'>金额合计："+result+"</span>");
		    }
		});
	},
	//根据日期查询申请单据
	queryShipReq : function(button) {
		var me = this;
		me.shipreqdetailtemplist.store.removeAll();//先删除历史遗留数据
		var submitValue = me.shipreqlist.down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load({
		    scope: this,
		    callback: function(records, operation, success) {
				var result=0;
				records.forEach(function(record){
					result+=record.get('total_money');
				});
				me.shipreqlist.down('button[name=total_money]').setText("<span style='color:red;font-size:18px;'>金额合计："+result+"</span>");
		    }
		});
	},
	//索引定位
	selectDetailRecord : function(view, record, item, index, e){
		var me = this;me.index=index;
		me.shipreqform.loadRecord(record);
		
		me.shipreqdetailtemplist.store.on('beforeload',function(store,options) {
			var new_params = { shipId : record.get('ship_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqdetailtemplist.store.load();
	},
	//弹出出库明细界面
	popLotNoWin : function(button) {
		var me = this;
		var record = me.shipreqdetailtemplist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改入库订单数据！');
			return;
		}
		me.outstockdetailwin.down('form').loadRecord(record);
		me.outstockdetailwin.show();
	},
	//保存批号信息
	saveShipReqLotNo : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/saveShipReqLotNo.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.shipreqlist.store.load();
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
	popMemoWin : function(button) {
		var me = this;
		var record = me.shipreqlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.feedbackwin.down('form').loadRecord(record);
		me.feedbackwin.show();
	},
	saveFeedBack : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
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
				me.shipreqlist.store.load();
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
	setExpress : function(button) {
		var me = this;
		var record = me.shipreqlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择数据！');
			return;
		}
		me.expresswin.down('form').loadRecord(record);
		me.expresswin.show();
	},
	//弹出物流公司
	popExpressWin : function(view, record, item, index, e) {
		var me = this;
		me.expresswin.down('form').loadRecord(record);
		me.expresswin.show();
	},
	saveExpress : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/saveExpress.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.shipreqlist.store.load();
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
	uploadOutStock : function(button) {
		var me = this;
		var record = me.shipreqlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.uploadwin.show();
	},
	//上传图片自动刷新
	put: function(button){
		var me = this;
		var record = me.shipreqlist.getSelectionModel().getLastSelected();
		var shipId = record.get('ship_id');
		var me = this,win = button.up('window'), 
		form = win.down('form');
		form.getForm().submit({
			clientValidation : true,
			url: 'material/uploadOutStock.action',
			method : 'POST',
			params : {shipId : shipId},
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '上传成功');
				me.uploadwin.close();
				me.shipreqlist.store.load();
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
	showShipReqAttachMent : function(button) {
		var me = this;
		var record = me.shipreqlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		if (Ext.isEmpty(record.get('receipt_file'))) {
			Ext.Msg.alert('提示','没有要查看的附件！');
			return;
		}
		var filename = record.get('receipt_file');
		var url = "material/showShipReqAttachMent.action?";
		var para = "filename="+encodeURI(encodeURI(filename));
		window.open("../xydyOA/" + url+para, "_blank");
	}
});