Ext.define('XYDYOA.controller.xydy_0405', {
	extend : 'Ext.app.Controller',
	views : ['financial.RemitAcctList','financial.RemitClaimList','financial.ImportExcel','financial.EditRemit','financial.EditSaleOrder',
	         'material.SaleOrderWin','material.SaleOrderList','material.SaleOrderDetailTempList'],
	stores : ['RemitAcct', 'RemitClaim'],
	models : ['RemitAcct','RemitClaim'],
	requires: [
	           'XYDYOA.store.MSaleOrder',
	           'XYDYOA.store.MSaleOrderDetail'
	          ],
	refs : [{
				ref : "RemitAcctList",
				selector : "remitacctlist"
			},{
				ref : "RemitClaimList",
				selector : "remitclaimlist"
			},{
				ref : "ImportExcel",
				selector : "importexcel"
			}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('remitacctlist'));
		currModulePage.add(Ext.widget('remitclaimlist'));
		me.view = Ext.widget('editremit');
		me.importView = Ext.widget('importexcel');
		me.saleorderwin = Ext.widget('saleorderwin');
		me.saleorderlist = me.saleorderwin.down("saleorderlist");
		me.saleorderdetailtemplist = me.saleorderwin.down("saleorderdetailtemplist");
		
		me.editsaleorder = Ext.widget('editsaleorder');
		
		me.getRemitAcctList().down('button[action=refresh]').on('click',me.refresh, me);
		
		me.getRemitAcctList().down('button[action=query]').on('click',me.refresh,me);
		//剔除无效数据
		me.getRemitAcctList().down('button[action=deleteRemitAcct]').on('click',me.deleteRemitAcct,me);
		//打开EXCEL对话框
		me.getRemitAcctList().down('button[action=importData]').on('click',me.importData,me);
		//打开认证界面
		me.getRemitAcctList().down('button[action=remitClaim]').on('click',me.remitClaim,me);
		//开始导入EXCEL
		me.importView.down('filefield[name=excel]').on('change',me.importexcel,me);
		//认领人员撤销单据
		me.getRemitClaimList().down('button[action=cancelClaim]').on('click',me.cancelClaim,me);
		
		//刷新按钮带条件
		me.saleorderlist.down('button[action=querySaleOrder]').on('click',me.querySaleOrder,me);
		//加载销售订单明细
		me.saleorderlist.on('select',me.selectTempRecord,me);
		
		//关联销售订单
		me.getRemitAcctList().down('button[action=referenceOrder]').on('click',me.referenceOrder, me);
		//双击销售订单
		me.saleorderlist.on('itemdblclick',me.popSaleOrderWin,me);
		//保存回款信息和销售订单进行关联
		me.editsaleorder.down('button[action=save]').on('click',me.saveRemitAndSale,me);
		
		me.getRemitAcctList().on('itemdblclick',me.loadRecordForm,me);
		me.view.down('button[action=save]').on('click',me.saveClaim,me);
		me.getRemitAcctList().on('select',me.selectRecord,me);
		me.getRemitAcctStore().on('load',me.loadStore,me);
		this.control({});
	},
	//主store回调函数
	loadStore : function(store,records,successful){
		var me = this;
		if(successful){
			me.getRemitClaimStore().removeAll();
	    	if(store.getTotalCount()>0){
	    		if(!Ext.isEmpty(me.index)){
					me.getRemitAcctList().getSelectionModel().select(me.index);
				}else{
					me.getRemitAcctList().getSelectionModel().select(0);
				}
	    	}else{
	    		Ext.Msg.alert('提示', '未查到相关数据！');
	    	}
		}else{
			 Ext.Msg.alert('提示', '数据加载失败！');
		}
	},
	//引用销售订单
	referenceOrder : function(button) {
		var me = this;
		record = me.getRemitAcctList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要关联的回款信息！');
			return;
		}
		if (record.get('status')=='1') {
			Ext.Msg.alert('提示','已经完成认领！');
			return;
		}
		if (record.get('balance')==0) {
			Ext.Msg.alert('提示','认领金额为零,不可认领！');
			return;
		}
		me.saleorderwin.show();
		var submitValue = me.saleorderlist.down('form').getValues();
		submitValue.remitFlag = '1';//回款未结束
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
		submitValue.remitFlag = '1';//回款未结束
		submitValue.isSave = '2';//已经确认的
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
	 popSaleOrderWin : function(view, record, item, index, e) {
		var me = this;
		
		var remintRecord = me.getRemitAcctList().getSelectionModel().getLastSelected();
		
		var remitId = remintRecord.get('remit_id');
		var sorderId = record.get('sorder_id');
		var remitMoney = remintRecord.get('balance');
		me.editsaleorder.down('form').down('hiddenfield[name=remitId]').setValue(remitId);
		me.editsaleorder.down('form').down('hiddenfield[name=sorderId]').setValue(sorderId);
		me.editsaleorder.down('form').down('numberfield[name=remitMoney]').setValue(remitMoney);
		me.editsaleorder.show();
	},
	saveRemitAndSale : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		data.empCode = Ext.util.Cookies.get('empSn');
		data.empName = Ext.util.Cookies.get('empName');
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'financial/saveRemitAndSale.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				Ext.Msg.alert('提示', '回款成功！');
				win.close();
				me.editsaleorder.close();
				me.getRemitAcctStore().load();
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
	selectRecord : function(grid,record,index){
		var me = this;me.index=index;
		me.getRemitClaimStore().on('beforeload',function(store,options) {
			var new_params = { remitId : record.get('remit_id')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getRemitClaimStore().load();
	},
	refresh : function(button) {
		var me=this;
		var submitValue = me.getRemitAcctList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getRemitAcctStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getRemitAcctStore().load();
	},
	deleteRemitAcct : function(button) {
		var me = this,record = me.getRemitAcctList().getSelectionModel().getLastSelected();
		
		//如果不是董经理 无权限
		if(Ext.util.Cookies.get('userId')!='00014'){
			Ext.Msg.alert('提示', '无权限！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定要剔除无效数据吗   ？', function(btn) { 
			if (btn == 'yes') {
				if(!Ext.isEmpty(record)){
					var remitId = record.get('remit_id');
					Ext.Ajax.request({
						url : 'financial/deleteRemitAcctAction.action',
						params : {remitId : remitId},
						callback: function(action, success, response){
							if(success){
								me.getRemitAcctStore().load();
							}else{
								Ext.Msg.alert('提示', '剔除失败！');
							}
						}	
					});
				}
		}}));
	},
	importData : function(button) {
		if(Ext.util.Cookies.get('userId')!='00014'){
			Ext.Msg.alert('提示', '无权限！');
			return;
		}
		var me = this;
		me.importView.show();
	},
	remitClaim : function(button) {
		var me = this,record = me.getRemitAcctList().getSelectionModel().getLastSelected();
		var remitId = record.get('remit_id');
		
		var company = record.get('remit_company');
		var balance = record.get('balance');
		var status = record.get('status');
		if(status=='1'){
			Ext.Msg.alert('提示', '已经完成，不可重复认证');
			return;
		}
		me.view.down('textfield[name=remit_id]').setValue(remitId);
		me.view.down('textfield[name=claim_amount]').setValue(balance);
		me.view.down('displayfield[name=remit_company]').setValue(company);
		me.view.show();
		
	},
	loadRecordForm : function(button) {
		var me = this,record = me.getRemitAcctList().getSelectionModel().getLastSelected();
		var remitId = record.get('remit_id');
		
		var company = record.get('remit_company');
		var balance = record.get('balance');
		var status = record.get('status');
		if(status=='1'){
			Ext.Msg.alert('提示', '已经完成，不可重复认证');
			return;
		}
		me.view.down('textfield[name=remit_id]').setValue(remitId);
		me.view.down('textfield[name=claim_amount]').setValue(balance);
		me.view.down('displayfield[name=remit_company]').setValue(company);
		me.view.show();
	},
	importexcel : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'financial/importRemitAction.action',
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				if(action.result.status=='-1'){
					me.getImportExcel().close();
					Ext.Msg.alert('提示', '请注意，含有重复数据！');
					return;
				}
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '导入成功');
				me.getImportExcel().close();
				me.getRemitAcctStore().load();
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
	saveClaim : function(button) {
		var me = this,win = button.up('window'),record = me.getRemitAcctList().getSelectionModel().getLastSelected();
		form = win.down('form');
		var claim_amount = me.view.down('textfield[name=claim_amount]').getValue();
		var balance = record.get('balance');
		
		if(claim_amount>balance){
			Ext.Msg.alert('提示', '认领金额不能大于余额');
			return;
		}
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url :'financial/saveClaimAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.view.down('textfield[name=agency]').setValue('');
				me.view.down('textfield[name=remark]').setValue('');
				win.close();
				me.getRemitAcctStore().load();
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

	cancelClaim : function(button) {
		var me = this,record = me.getRemitClaimList().getSelectionModel().getLastSelected();
		if (Ext.Msg.confirm('提示', '确定要撤销认领吗   ？', function(btn) { 
			if (btn == 'yes') {
				if(!Ext.isEmpty(record)){
					var claimId = record.get('claim_id');
					Ext.Ajax.request({
						url : 'financial/cancleClaimAction.action',
						params : {claimId : claimId},
						callback: function(action, success, response){
							if(success){
								me.getRemitAcctStore().load();
							}else{
								Ext.Msg.alert('提示', '回款认领失败！');
							}
						}	
					});
				}
		}}));
		
	}
});