/**
 * 发票管理
 */
Ext.define('XYDYOA.controller.xydy_0109', {
	extend : 'Ext.app.Controller',
	views : ['material.SaleOrderList','material.SaleOrderDetailTempList','material.SaleOrderPanel','material.EditRemit',
	         'material.ResponseInvoice','material.InvoiceList'],
	stores : ['MInvoice'],
	models : ['MSaleOrder','MSaleOrderDetail','MInvoice'],
	requires: [
	           'XYDYOA.store.MSaleOrder',
	           'XYDYOA.store.MSaleOrderDetail'
	          ],
	refs : [{
			  ref : "invoiceList",
			  selector : "invoicelist"
		  }],
	init : function(currModulePage) {
		var me = this;
		var index = 0;
		me.saleorderpanel = Ext.widget('saleorderpanel');
		me.saleorderlist = me.saleorderpanel.down("saleorderlist");
		me.saleorderdetailtemplist = me.saleorderpanel.down("saleorderdetailtemplist");
		
		currModulePage.add(me.saleorderpanel);
		currModulePage.add(Ext.widget('invoicelist'));
		
		me.editremit = Ext.widget('editremit');
		
		me.responseInvoiceWin = Ext.widget('responseinvoice');
		//刷新按钮带条件
		me.saleorderlist.down('button[action=querySaleOrder]').on('click',me.querySaleOrder,me);
		//加载历史订单明细
		me.saleorderlist.on('select',me.selectTempRecord,me);
		
		//弹出开票窗口
		me.saleorderlist.down('button[action=popResponseInvoiceWin]').on('click',me.popResponseInvoiceWin,me);
		//保存发票信息
		me.responseInvoiceWin.down('button[action=save]').on('click',me.saveResponseInvoice,me);
		
		
		//弹出回款窗口
		me.saleorderlist.down('button[action=saveRemit]').on('click',me.popRemitWin,me);
		//保存回款信息
		me.editremit.down('button[action=save]').on('click',me.saveRemit,me);
		
		//回调函数 定位用
		me.saleorderlist.store.on('load',me.loadStore,me);
		
		currModulePage.on('activate',me.onActivate,me);
		this.control({});
	},
	onActivate : function(){
		var me = this;
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.invoiceFlag = '1';//开票未完成
		submitValue.isSave = '2';//已经确认的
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
		submitValue.isSave = '2';//已经确认的
		var jsonData = Ext.JSON.encode(submitValue);
		me.saleorderlist.store.on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderlist.store.load();
	},
	//加载历史单据明细
	selectTempRecord : function(grid,record,index){
		var me = this;
		me.index = index;
		me.saleorderdetailtemplist.store.on('beforeload',function(store,options) {
			var new_params = { sorderId : record.get('sorder_id'),isSave:record.get('is_save')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.saleorderdetailtemplist.store.load();
	    
	    me.getMInvoiceStore().on('beforeload',function(store,options) {
			var new_params = { sorderId : record.get('sorder_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getMInvoiceStore().load();
	},
	//主store回调函数
	loadStore : function(store,records,successful){
		var me = this;
		if(successful){
			me.saleorderdetailtemplist.store.removeAll();
			me.getMInvoiceStore().removeAll();
	    	if(store.getTotalCount()>0){
	    		if(!Ext.isEmpty(me.index)){
					me.saleorderlist.getSelectionModel().select(me.index);
				}else{
					me.saleorderlist.getSelectionModel().select(0);
				}
	    	}
		}else{
			 Ext.Msg.alert('提示', '数据加载失败！');
		}
	},
	popResponseInvoiceWin : function(button) {
		var me = this;
		var record = me.saleorderlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择销售订单单据！');
			return;
		}
		if (record.get('invoice_status')=='4') {
			Ext.Msg.alert('提示','不用开具发票！');
			return;
		}
		me.responseInvoiceWin.down('hiddenfield[name=sorder_id]').setValue(record.get('sorder_id'));
		
		var string = record.get('invoice_info');
		if (typeof string == "undefined" || string == null || string == "") {
			string=string.replace(/\r\n/g,"<BR>")  
	        string=string.replace(/\n/g,"<BR>");  
	    }
		me.responseInvoiceWin.down('displayfield[name=invoice_info]').setValue(string);
		me.responseInvoiceWin.show();
	},
	saveResponseInvoice : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		data.invoice_emp=Ext.util.Cookies.get('empSn');
		data.invoice_emp_name=Ext.util.Cookies.get('empName');
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/saveResponseInvoice.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				var submitValue = me.saleorderlist.down('form').getValues();
				submitValue.isSave = '2';//已经确认的
				var jsonData = Ext.JSON.encode(submitValue);
				me.saleorderlist.store.on('beforeload', function (store, options) {
			        var new_params = {jsonString: jsonData};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.saleorderlist.store.load();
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
	popRemitWin : function(button) {
		var me = this;
		var record = me.saleorderlist.getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择销售订单单据！');
			return;
		}
		me.editremit.down('hiddenfield[name=sorder_id]').setValue(record.get('sorder_id'));
		me.editremit.down('numberfield[name=remit_money]').setValue(record.get('un_remit_money'));
		me.editremit.show();
	},
	saveRemit : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'material/updateSaleOrder.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				win.close();
				var submitValue = me.saleorderlist.down('form').getValues();
				submitValue.isSave = '2';//已经确认的
				var jsonData = Ext.JSON.encode(submitValue);
				me.saleorderlist.store.on('beforeload', function (store, options) {
			        var new_params = {jsonString: jsonData};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.saleorderlist.store.load();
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
	}
});