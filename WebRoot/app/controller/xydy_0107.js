/**
 * 发货出库
 */
Ext.define('XYDYOA.controller.xydy_0107', {
	extend : 'Ext.app.Controller',
	views : ['material.OutStockDetailList','material.EditOutStockDetail','material.ShipReqForm','material.EditExpress',
	         'material.ShipReqWin','material.ShipReqList','material.ShipReqDetailTempList'],
//	stores : ['MShipReq','MShipReqDetail'],
	models : ['MShipReq','MShipReqDetail'],
	requires: [
	           'XYDYOA.store.MShipReq',
	           'XYDYOA.store.MShipReqDetail'
	          ],
	refs : [{
			ref : "outStockDetailList",
			selector : "outstockdetaillist"
		  },{
			ref : "shipReqForm",
			selector : "shipreqform"
		  }],
	init : function(currModulePage) {
		var me = this;
		me.shipId = -1;
		
		currModulePage.add(Ext.widget('outstockdetaillist'));
		currModulePage.add(Ext.widget('shipreqform'));
		
		me.shipreqwin = Ext.widget('shipreqwin');
		me.shipreqlist = me.shipreqwin.down("shipreqlist");
		me.shipreqdetailtemplist = me.shipreqwin.down("shipreqdetailtemplist");
		
		me.outstockdetailwin = Ext.widget('editoutstockdetail');
		me.expresswin = Ext.widget('editexpress');
		//弹出待发货界面
		me.getOutStockDetailList().down('button[action=popOutStockWin]').on('click',me.popOutStockWin,me);
		//刷新按钮带条件
		me.shipreqlist.down('button[action=refresh]').on('click',me.queryShipReq,me);
		//加载待出库明细
		me.shipreqlist.on('select',me.selectTempRecord,me);
		//选择待发货单加载到主界面进行后续操作
		me.shipreqlist.on('itemdblclick',me.loadShipReq,me);
		//设置物流公司
		me.shipreqlist.down('button[action=setExpress]').on('click',me.setExpress,me);
		me.expresswin.down('button[action=save]').on('click',me.saveExpress,me);
		
		//加载右侧的详细信息
		me.getOutStockDetailList().on('select',me.loadShipReqRecord,me);
		//下载模板文件
		me.getOutStockDetailList().down('button[action=downLoadAttachment]').on('click',me.downLoadAttachment,me);
		
		//编辑批号信息
		me.getOutStockDetailList().on('itemdblclick',me.popLotNoWin,me);
		//保存批号
		me.outstockdetailwin.down('button[action=saveShipReqLotNo]').on('click',me.saveShipReqLotNo,me);
		//确认出库
		me.getOutStockDetailList().down('button[action=confirmOutStock]').on('click',me.confirmOutStock,me);
		//导出销售订单
		me.getOutStockDetailList().down('button[action=exportWord]').on('click',me.exportWord,me);
		this.control({});
	},
	loadShipReqRecord : function(view, record, item, index, e){
		var me = this;
		me.getShipReqForm().loadRecord(record);
	},
	//弹出出库明细界面
	popLotNoWin : function(button) {
		var me = this;
		var record = me.getOutStockDetailList().getSelectionModel().getLastSelected();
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
				me.getOutStockDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {shipId: me.shipId};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getOutStockDetailList().store.load();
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
	//正式出库
	confirmOutStock : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/confirmOutStock.action',
				params : {shipId : me.shipId},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>出库成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						var shipId = me.shipId;
						me.shipId = -1;
						me.getOutStockDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {shipId: me.shipId};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getOutStockDetailList().store.load();
//						var url = "material/createWord.action?shipId="+shipId+"&filename=/ship.docx";
//						window.open("../xydyOA/" + url, "_blank");
					}
					if (success == false) {
						var msg = ['出库失败！'];
						alert(msg.join(''));
					}
				}
			}
		//保存之前 检查数量是否都填写完整
		var index = me.getOutStockDetailList().store.findExact('lot_no','');
		if(index>=0){
			if (Ext.Msg.confirm('提示', '批号为空，是否继续？', function(btn) { if (btn == 'yes') {
				Ext.Ajax.request(requestConfig);
			}}));
		}else{
			Ext.Ajax.request(requestConfig);
		}
	},
	//弹出选择出库界面
	popOutStockWin : function(button) {
		var me = this;
		me.shipreqdetailtemplist.store.removeAll();//先删除历史遗留数据
		me.shipreqwin.show();
		var submitValue = me.shipreqlist.down('form').getValues();
		submitValue.isSave = '1'; 
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load();
	},
	//根据日期查询申请单据
	queryShipReq : function(button) {
		var me = this;
		me.shipreqdetailtemplist.store.removeAll();//先删除历史遗留数据
		var submitValue = me.shipreqlist.down('form').getValues();
		submitValue.isSave = '1'; //查询发货申请状态为发货完成的单据
		var jsonData = Ext.JSON.encode(submitValue);
		me.shipreqlist.store.on('beforeload', function (store, options) {
			var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqlist.store.load();
	},
	//加载临时出库明细
	selectTempRecord : function(view, record, item, index, e){
		var me = this;
		me.shipId = record.get('ship_id');
		me.shipreqdetailtemplist.store.on('beforeload', function (store, options) {
	        var new_params = {shipId: me.shipId};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.shipreqdetailtemplist.store.load();
	},
	//选择临时出库加载到主界面进行后续操作
	loadShipReq : function(view, record, item, index, e) {//双击的时候 也会出发select事件
		var me = this;
		me.shipreqwin.close();
		me.shipId = record.get('ship_id');
		me.getOutStockDetailList().store.on('beforeload', function (store, options) {
	        var new_params = {shipId: me.shipId};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getOutStockDetailList().store.load();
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
	//下载模板文件
	downLoadAttachment : function(button) {
		var me = this;
		if(me.shipId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		if(me.getMShipReqDetailStore().getTotalCount()<=0){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		var filename = me.getMShipReqDetailStore().getAt(0).get('attachment');
		var url = "material/downLoadFile.action?";
		var para = "filename="+encodeURI(encodeURI(filename));
		window.open("../xydyOA/" + url+para, "_blank");
	},
	exportWord : function(button) {
		var me = this;
		var record = me.getOutStockDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择发货单据！');
			return;
		}
		var shipId = me.shipId;
		var url = "material/createWord.action?shipId="+shipId+"&filename=/ship.docx";
		window.open("../xydyOA/" + url, "_blank");
	}
});