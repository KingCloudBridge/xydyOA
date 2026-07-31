/**
 * 销售订单
 */
Ext.define('XYDYOA.controller.xydy_0105', {
	extend : 'Ext.app.Controller',
	views : ['material.SaleOrderWin','material.SaleOrderList','material.SaleOrderDetailTempList',
	         'material.SaleOrderDetailList','material.EditSaleOrderDetail','material.EditAgency','material.SupplierList'],
	stores : ['MSupplier','DictAgencyAddress'],
	models : ['MSaleOrder','MSaleOrderDetail','MSupplier','Common','DictAgencyAddress'],
	requires: [
	           'XYDYOA.store.MSaleOrder',
	           'XYDYOA.store.MSaleOrderDetail',
	           'XYDYOA.store.BuyersData'
	          ],
	refs : [{
			  ref : "supplierList",
			  selector : "supplierlist"
		  },{
			  ref : "saleOrderDetailList",
			  selector : "saleorderdetaillist"
		  }],
	init : function(currModulePage) {
		var me = this;
		me.sorderId = -1;
	
		currModulePage.add(Ext.widget('saleorderdetaillist'));
		currModulePage.add(Ext.widget('supplierlist'));
		
		me.agencywin = Ext.widget('editagency');
		me.saleorderdetailwin = Ext.widget('editsaleorderdetail');
		
		me.saleorderwin = Ext.widget('saleorderwin');
		me.saleorderlist = me.saleorderwin.down("saleorderlist");
		me.saleorderdetailtemplist = me.saleorderwin.down("saleorderdetailtemplist");
		//双击字典生成销售订单
		me.getSupplierList().on('itemdblclick',me.createSaleOrder,me);
		
		//草稿箱
		me.getSaleOrderDetailList().down('button[action=popSaleOrderWin]').on('click',me.popSaleOrderWin,me);
		//根据日期查询销售申请单据
		me.saleorderlist.down('button[action=querySaleOrder]').on('click',me.querySaleOrder,me);
		//加载历史订单明细
		me.saleorderlist.on('select',me.selectTempRecord,me);
		//选择销售订单加载到主界面
		me.saleorderlist.on('itemdblclick',me.loadSaleOrder,me);
		//编辑数量金额等信息
		me.getSaleOrderDetailList().on('itemdblclick',me.popAmountWin,me);
		//保存数量
		me.saleorderdetailwin.down('button[action=save]').on('click',me.saveAmount,me);
		
		//弹出买方窗口
		me.getSaleOrderDetailList().down('button[action=popFillAgencyWin]').on('click',me.popFillAgencyWin,me);
		//保存客户信息
		me.agencywin.down('button[action=save]').on('click',me.saveSaleOrderAgency,me);
		
		//发货单预览
		me.getSaleOrderDetailList().down('button[action=preview]').on('click',me.preview,me);
		
		//确认单据导出WORD
		me.getSaleOrderDetailList().down('button[action=confirmSaleOrder]').on('click',me.confirmSaleOrder,me);
		
		//撤销销售订单
		me.getSaleOrderDetailList().down('button[action=cancleSaleOrder]').on('click',me.cancleSaleOrder,me);
		me.saleorderlist.down('button[action=cancle]').on('click',me.cancle,me);
		//导出销售订单
		//me.getSaleOrderDetailList().down('button[action=exportWord]').on('click',me.exportWord,me);
		me.agencywin.down('selector[name=agency_name]').on('select',me.loadAgencyAddress,me);
		this.control({});
	},
	loadAgencyAddress : function(me, grid, record, item, index, event){
		var me = this;
		var agency_code = record.get('code');
		//打开地址
		me.getDictAgencyAddressStore().on('beforeload', function (store, options) {
	        var new_params = { agency_code: agency_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictAgencyAddressStore().load({
		    scope: this,
		    callback: function(records, operation, success) {
				if(records.length==1){
		    		var serialId = records[0].get('serial_id');
		    		me.agencywin.down('combo[name=serial_id]').setValue(serialId);
		    	}
		    }
		});
	},
	//弹出选择申请单界面
	popSaleOrderWin : function(button) {
		var me = this;
		me.saleorderwin.show();
		me.saleorderdetailtemplist.store.removeAll();//先删除历史遗留数据
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.empCode = Ext.util.Cookies.get('empSn');
		submitValue.isSave='0';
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
		submitValue.empCode = Ext.util.Cookies.get('empSn');
		submitValue.isSave='0';
		var jsonData = Ext.JSON.encode(submitValue);
		me.saleorderlist.store.on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderlist.store.load();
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
	loadSaleOrder : function(view, record, item, index, e) {
		var me = this;
		var sorderId = record.get('sorder_id');
		var isSave = record.get('is_save');
		if(isSave != '0'){
			Ext.Msg.alert('提示', '只能选择草稿！');
			return;
		}
		me.saleorderwin.close();
		me.sorderId = sorderId;
		me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
	        var new_params = {sorderId: sorderId,isSave : '0'};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getSaleOrderDetailList().store.load();
	},
	//双击字典根据插入一条申请数据
	createSaleOrder : function() {
		var me = this;
		var record = me.getSupplierList().getSelectionModel().getLastSelected();
		var empCode = Ext.util.Cookies.get('empSn');
		var empName = Ext.util.Cookies.get('empName');
		var requestConfig = {
				clientValidation : true,
				url : 'material/createSaleOrder.action',
				params : {supplierId: record.get('id'),sorderId:me.sorderId,empCode:empCode,empName:empName},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>单据生成成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						var result = Ext.decode(response.responseText);
						me.sorderId = result.sorderId;
						me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {sorderId: result.sorderId,isSave : '0'};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getSaleOrderDetailList().store.load();
					}
					if (success == false) {
						var msg = ['订单生成失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//弹出买方信息界面录入发票及买方信息
	popFillAgencyWin : function(button) {
		var me = this;
		if(me.getSaleOrderDetailList().store.getTotalCount()==0){
			Ext.Msg.alert('提示','请先选择申请单据！');
			return;
    	}
		me.agencywin.down('combo[name=invoice_status]').setValue('');
		me.agencywin.down('combo[name=serial_id]').setValue('');
		me.agencywin.down('selector[name=agency_name]').hiddenEl.setValue('');
		me.agencywin.down('selector[name=agency_name]').setValue('');
		me.agencywin.down('hiddenfield[name=sorder_id]').setValue(me.sorderId);
		me.agencywin.show();
	},
	//保存客户信息
	saveSaleOrderAgency : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		data.invoice_name = me.agencywin.down('combo[name=invoice_status]').getRawValue(); 
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateSaleOrder.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.saleorderdetailwin.down('form').down('numberfield').setValue('');
				win.close();
				me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {sorderId: me.sorderId,isSave : '0'};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getSaleOrderDetailList().store.load();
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
	//录入编辑数量
	popAmountWin : function() {
		var me = this;
		var index = me.getSaleOrderDetailList().store.findExact('agency_code','');
		if(index>=0){
			Ext.Msg.alert('提示', '请把买方信息补充完整！');
			return;
		}
		var record = me.getSaleOrderDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择销售单据！');
			return;
		}
		me.saleorderdetailwin.down('form').loadRecord(record);
		me.saleorderdetailwin.show();
	},
	//保存数量
	saveAmount : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateSaleOrderDetail.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.saleorderdetailwin.down('form').down('numberfield').setValue('');
				win.close();
				me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
			        var new_params = {sorderId: me.sorderId,isSave : '0'};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getSaleOrderDetailList().store.load();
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
	//发货单预览
	preview : function(button) {
		var me = this;
		if(me.sorderId==-1){
			Ext.Msg.alert('提示','无数据！');
			return;
		}
		var sorderId = me.sorderId;
		var url = "material/createWord.action?sorderId="+sorderId+"&previewFlag=1&filename=/sale.docx";
		window.open("../xydyOA/" + url,"_blank");
	},
	//确认单据
	confirmSaleOrder : function(button) {
		var me = this;
		var index = me.getSaleOrderDetailList().store.findExact('amount',0);
		if(index>=0){
			Ext.Msg.alert('提示', '请填写数量价格！');
			return;
		}
		var sorderId = me.sorderId;
		var requestConfig = {
				clientValidation : true,
				url : 'material/confirmSaleOrder.action',
				params : {sorderId : me.sorderId},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.sorderId = -1;//置为初始状态
						me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {sorderId: me.sorderId,isSave : '0'};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getSaleOrderDetailList().store.load();
						var url = "material/createWord.action?sorderId="+sorderId+"&filename=/sale.docx";
						window.open("../xydyOA/" + url, "_blank");
					}
					if (success == false) {
						var msg = ['保存失败！'];
						alert(msg.join(''));
					}
				}
			}
		Ext.Ajax.request(requestConfig);
	},
	//撤销销售订单
	cancleSaleOrder : function(button) {
		var me = this;
		me.saleorderwin.show();
		me.saleorderdetailtemplist.store.removeAll();//先删除历史遗留数据
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.empCode = Ext.util.Cookies.get('empSn');
//		submitValue.isSave='1';
		var jsonData = Ext.JSON.encode(submitValue);
		me.saleorderlist.store.on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderlist.store.load();
	},
	//取消销售订单
	cancle : function(button) {
		var me = this;
		var record = me.saleorderlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择销售单据！');
			return;
		}
		if (record.get('is_save')=='2') {
			Ext.Msg.alert('提示','已经确认，不允许撤销！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要撤销吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'material/cancleSaleOrder.action',
				params : {sorderId : record.get('sorder_id')},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>撤销成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.saleorderwin.close();
						me.getSaleOrderDetailList().store.on('beforeload', function (store, options) {
					        var new_params = {sorderId: me.sorderId,isSave : '0'};
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getSaleOrderDetailList().store.load();
					}
					if (success == false) {
						var msg = ['撤销失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	},
	exportWord : function(button) {
		var me = this;
		var record = me.getSaleOrderDetailList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择销售单据！');
			return;
		}
		var sorderId = me.sorderId;
		var url = "material/createWord.action?sorderId="+sorderId+"&filename=/sale.docx";
		window.open("../xydyOA/" + url, "_blank");
	}
});