Ext.define('XYDYOA.controller.xydy_0805', {
	extend : 'Ext.app.Controller',
	views : [ 'cassette.YhCassetteVoucherInList','cassette.YhCassetteVoucherDetailIn','cassette.UpdateYhCassetteVoucherInForm','cassette.EditUpdateYhCassetteVoucherIn','cassette.EditAddYhCassetteVoucherIn','cassette.EditUpdateYhCassetteVoucher','cassette.UpdateYhCassetteVoucherForm','cassette.EditAddYhCassetteVoucherDetailIn','cassette.EditAddYhCassetteVoucherInWin','cassette.YhCassettePurchaseInfoApprovedList','cassette.EditImportCassetteVoucherDetailExcel','cassette.YhCasInStoreType'],
	stores : [ 'YhCassetteVoucherIn','YhCassetteVoucherDetailIn','YhCassettePurchaseInfoApproved' ],
	models : [ 'YhCassetteVoucherIn','YhCassetteVoucherDetailIn','YhCassettePurchaseInfoApproved' ],
	requires : ['XYDYOA.store.AgencyAllData','XYDYOA.store.YhCasVoucherInData','XYDYOA.store.YhCasOrderInfoData','XYDYOA.store.YhCasAsmInfoData'],
	refs : [{
		ref : "yhCassetteVoucherInList",
		selector : "yhcassettevoucherinlist"
	},{
		ref : "updateYhCassetteVoucherInForm",
		selector : "updateyhcassettevoucherinform"
	},{
		ref : "yhCassetteVoucherDetailIn",
		selector : "yhcassettevoucherdetailin"
	},{
		ref : "updateYhCassetteVoucherForm",
		selector : "updateyhcassettevoucherform"
	},{
		ref : "editAddYhCassetteVoucherIn",
		selector : "editaddyhcassettevoucherin"
	},{
		ref : "yhCassettePurchaseInfoApprovedList",
		selector : "yhcassettepurchaseinfoapprovedlist"
	},{
		ref : "YhCasInStoreType",
		selector : "yhcasinstoretype"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('yhcassettevoucherinlist'));
		currModulePage.add(Ext.widget('yhcassettevoucherdetailin'));

		me.view = Ext.widget('editaddyhcassettevoucherinwin');
		me.updateview = Ext.widget('editupdateyhcassettevoucherin');
//		me.addview = Ext.widget('editupdateyhcassettevoucher');
		me.addcasview = Ext.widget('editimportcassettevoucherdetailexcel');
		//入库确认选择
		me.checkstoretypeview = Ext.widget('yhcasinstoretype');
		
		me.getYhCassetteVoucherInList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhCassetteVoucherInList().down('button[action=add]').on('click',me.add,me);
		me.getYhCassetteVoucherInList().down('button[action=update]').on('click',me.update,me);
		me.getYhCassetteVoucherInList().on('itemdblclick',me.loadview,me);
//		me.getYhCassetteVoucherInList().on('itemdblclick',me.update,me);
		me.getYhCassetteVoucherInList().down('button[action=del]').on('click',me.del,me);
		me.getYhCassetteVoucherInList().down('button[action=query]').on('click',me.query,me);
		me.getYhCassetteVoucherInList().down('button[action=reset]').on('click',me.reset,me);
		me.getYhCassetteVoucherInList().on('itemclick',me.loaddetail,me);
		me.getYhCassetteVoucherInList().down('button[action=confirm]').on('click',me.confirm,me);
		me.getYhCassetteVoucherInList().down('button[action=print]').on('click',me.print,me);
		me.getYhCassettePurchaseInfoApprovedList().on('itemdblclick',me.selectpurid,me);
//		me.getYhCassetteVoucherInList().down('combo[name=acct_type]').on('select',me.selectacct,me);

		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('combo[name=acct_type]').on('select',me.selecttype,me);
		me.view.down('combo[name=store_type]').on('select',me.selectstore,me);

		me.updateview.down('button[action=save]').on('click',me.save,me);
		me.updateview.down('button[action=add]').on('click',me.adddetail,me);
		me.updateview.down('button[action=del]').on('click',me.deldetail,me);
		
		me.addcasview.down('filefield[name=excel]').on('change',me.importexcel,me);
		me.checkstoretypeview.down('button[action=confirm]').on('click',me.confirmtype,me);
		
		this.control({});
		me.getYhCassetteVoucherInStore().on('beforeload', function (store, options) {
			acct_type = me.getYhCassetteVoucherInList().down('combo[name=acct_type]').getValue();
			hosp_code = me.getYhCassetteVoucherInList().down('selector[name=hosp_code]').hiddenEl.getValue();
			voucher_bdate = me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_bdate]').getRawValue();
			voucher_edate = me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_edate]').getRawValue();
			store_type =  me.getYhCassetteVoucherInList().down('combo[name=store_type]').getValue();
			confirm_flag = me.getYhCassetteVoucherInList().down('combo[name=confirm_flag]').getValue();
	        var new_params = {acct_type: acct_type,hosp_code:hosp_code,voucher_bdate:voucher_bdate,voucher_edate:voucher_edate,store_type:store_type,confirm_flag:confirm_flag};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	refresh:function(button){
		var me = this;
		var cass_list = {"voucher_id":0};
		me.getYhCassetteVoucherInList().down('combo[name=acct_type]').reset();
		me.getYhCassetteVoucherInList().down('combo[name=confirm_flag]').reset();
		me.getYhCassetteVoucherInList().down('selector[name=hosp_code]').reset();
		me.getYhCassetteVoucherInList().down('selector[name=hosp_code]').hiddenEl.reset();
		me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_bdate]').reset();
		me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_edate]').reset();
		me.getYhCassetteVoucherInStore().load();
		me.getYhCassetteVoucherDetailInStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getYhCassetteVoucherDetailInStore().load();
	},
	add: function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.getEditAddYhCassetteVoucherIn().form.reset();
		me.view.down('datetimefield[name=voucher_date]').setValue(new Date());
		var store = me.getEditAddYhCassetteVoucherIn().down('combo[name=acct_type]').getStore();
		var index = store.findExact('code','10');//查找装配订单类型
		if (index!=-1){
			store.removeAt(0);//删除装配入库类型
		}
		me.view.show();
	},
	update: function(button) {
		var me = this;
		record = me.getYhCassetteVoucherInList().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		if(record.data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的出库单不能被更改！');
			return;
		}
//		me.updateview.saveOrupdate = '1';
//		me.updateview.down('form').loadRecord(record);
//		me.updateview.show();
		me.updateview.saveOrUpdate = '1';
		me.updateview.down('form').loadRecord(record);
		if(record.data.acct_type == '10'){
			me.updateview.down('button[action=add]').setDisabled(true);
			me.updateview.down('button[action=del]').setDisabled(true);
		}else{
			me.updateview.down('button[action=add]').setDisabled(false);
			me.updateview.down('button[action=del]').setDisabled(false);
		}
		var acct_type = me.updateview.down('hidden[name=acct_type]').getValue();
		var asm_id = me.updateview.down('hidden[name=asm_id]').getValue();
		var cas_code = me.updateview.down('hidden[name=cas_code]').getValue();
		me.updateview.show();
	},
	loaddetail: function(grid,record) {
		var me = this;
		var cass_list = {"voucher_id":record.get('voucher_id')};
		
		me.getYhCassetteVoucherDetailInStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhCassetteVoucherDetailInStore().loadPage(1);
	},
	query : function(button) {
//		var me = this;
//		acct_type = me.getYhCassetteVoucherInList().down('combo[name=acct_type]').getValue();
//		me.getYhCassetteVoucherInStore().currentPage=1;
//		if (acct_type == 10){
//			me.getYhCassetteVoucherInStore().getProxy().url='cassette/getCasVoucherOrderNoAction.action';
//		}
//		if (acct_type == 11 || acct_type == 12){
//			me.getYhCassetteVoucherInStore().getProxy().url='cassette/getCasVoucherInListAction.action';
//		}
		var me = this;
		acct_type = me.getYhCassetteVoucherInList().down('combo[name=acct_type]').getValue();
		me.getYhCassetteVoucherInStore().currentPage=1;
		me.getYhCassetteVoucherInStore().load();
	},
	//重置查询数据
	reset : function(button) {
		var me = this;
		me.getYhCassetteVoucherInList().down('combo[name=acct_type]').reset();
		me.getYhCassetteVoucherInList().down('combo[name=confirm_flag]').reset();
		me.getYhCassetteVoucherInList().down('selector[name=hosp_code]').reset();
		me.getYhCassetteVoucherInList().down('selector[name=hosp_code]').hiddenEl.reset();
		me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_bdate]').reset();
		me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_edate]').reset();
	},
//	reset : function(button) {
//		var me = this;
//		me.getYhCassetteVoucherInList().down('selector[name=agency_name]').setValue('');
//		me.getYhCassetteVoucherInList().down('selector[name=prj_name]').setValue('');
//		me.getYhCassetteVoucherInList().down('selector[name=agency_name]').hiddenEl.setValue('');
//		me.getYhCassetteVoucherInList().down('selector[name=prj_name]').hiddenEl.setValue('');
//		me.getYhCassetteVoucherInList().down('datefield[name=sign_bdate]').setRawValue('');
//		me.getYhCassetteVoucherInList().down('datefield[name=sign_edate]').setRawValue('');
//	},
	save:  function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		data.opt_emp = Ext.util.Cookies.get('empSn');
		var jsonData = Ext.JSON.encode(data);
		if (data.acct_type=="11"&&data.order_no==""){
			Ext.Msg.alert('提示','请选择订单！');
			return; 
		}
		form.getForm().submit({
			clientValidation: true,
			url: (win.saveOrUpdate=='1')?'cassette/updateYhCasVoucherInAction.action':'cassette/saveYhCasVoucherInAction.action',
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
				me.getYhCassetteVoucherInStore().load();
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
	del: function(button) {
		var me = this, records = me.getYhCassetteVoucherInList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if(records[0].data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的入库单不能被删除！');
			return;
		}
		var data = records[0].data;
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的(医院：'+records[0].get('agency_name')+',入库编号：'+records[0].get('voucher_no')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
			clientValidation : true,
			url : 'cassette/delYhCasVoucherInAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getYhCassetteVoucherInStore().remove(records);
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
	loadview: function(grid,record) {
		var me = this;
		if(record.data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的入库单不能被更改！');
			return;
		}
		if(record.data.acct_type == '10'){
			me.updateview.down('button[action=add]').setDisabled(true);
			me.updateview.down('button[action=del]').setDisabled(true);
		}else{
			me.updateview.down('button[action=add]').setDisabled(false);
			me.updateview.down('button[action=del]').setDisabled(false);
		}
		me.updateview.saveOrUpdate = '1';
		me.updateview.down('form').loadRecord(record);
		var acct_type = me.updateview.down('hidden[name=acct_type]').getValue();
		var asm_id = me.updateview.down('hidden[name=asm_id]').getValue();
		var cas_code = me.updateview.down('hidden[name=cas_code]').getValue();
		me.updateview.show();
	},
	adddetail:function(button){
		var me = this;
		me.addcasview.casCode = me.updateview.down('hidden[name=cas_code]').getValue();
		me.addcasview.down('displayfield[name=cas_code]').setValue(me.addcasview.casCode);
		me.addcasview.show();
	},
	savedetail:function(button){
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		data['voucher_id'] = me.addcasview.voucherId;
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url: 'cassette/addYhCasVoucherInAction.action',
			params: {
					jsonString: jsonData
				},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				alert('提示：'+action.result.msg);
				var sign = "<span style='color:green;font-weight:bold;'>添加药盒成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getYhCassetteVoucherDetailInStore().load();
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
	deldetail:function(button){
		var me = this, win = button.up('window'),
		records = me.updateview.down('grid').getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.msg.alert('提示','请选择要删除的药盒！');
			return;
		}
		var data = records[0].data;
		delete data['gue_flag'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的(药盒编号：'+records[0].get('cas_id')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
			clientValidation : true,
			url : 'cassette/delYhCasDetailInAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getYhCassetteVoucherDetailInStore().loadPage(1);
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
	querycas : function(button) {
		var me = this;
		vane = me.getUpdateYhCassetteVoucherForm().down('textfield[name=vane]').getValue();
		drug_name = me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_name]').getValue();
		drug_code = me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_code]').getValue();
		
		if (vane == null){
			vane = '';
		}
		if (drug_name == null){
			drug_name = '';
		}
		if (drug_code == null){
			drug_code = '';
		}
		me.getYhCassetteVoucherDetailAllStore().on('beforeload', function (store, options) {
			var cass_list = {"vane":vane,"drug_name":drug_name,"drug_code": drug_code};
	        var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getYhCassetteVoucherDetailAllStore().currentPage=1;
		me.getYhCassetteVoucherDetailAllStore().load();
	},
	resetcas : function(button) {
		var me = this;
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=vane]').setValue('');
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_name]').setValue('');
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_code]').setValue('');
	},
	confirm: function(button) {
		var me = this;
		var records = me.getYhCassetteVoucherInList().getSelectionModel().getSelection();
		var record = me.getYhCassetteVoucherInList().getSelectionModel().getLastSelected();
		var storeType = record.data.store_type;
		var acctType = record.data.acct_type;
		var tmp = Ext.JSON.encode(record.data);
		if(Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要确认的数据！');
			return;
		}
		var ids = '';
		for(var i = 0; i < records.length; i = i + 1)
		{
			if(records[i].data.confirm_flag == '1'){
				Ext.Msg.alert('提示','已审核的订单不能再次确认！');
				return;
			}
			ids += records[i].data.voucher_id + ' ';
		}
		if (acctType=='12' && storeType=='1'){
			me.checkstoretypeview.show();
		}else{
			if (Ext.Msg.confirm('提示', '确定选择的数据要确认入库吗   ？',
				function
				(btn) {
					if (btn == 'yes') {
						Ext.Ajax.request( {
							url : 'cassette/execProcCasConfirmAction.action',
							params: {
									jsonString:tmp,
									emp_id:Ext.util.Cookies.get('empSn')
								},
							callback : function(option, success, response) {
								var flag = Ext.decode(response.responseText).result[0][0];
								var flag_content = Ext.decode(response.responseText).result[0][1];
								if (success) {
									Ext.Msg.alert('提示', flag_content);
									me.getYhCassetteVoucherInStore().load();
									me.getYhCassetteVoucherDetailInStore().removeAll();
								}
							}
						});
					}
				})) {}
		}
//		
		
//		if (Ext.Msg.confirm('提示', '确定选择的数据要确认入库吗   ？',
//				function
//				(btn) {
//					if (btn == 'yes') {
//						Ext.Ajax.request( {
//							url : 'cassette/execProcCasConfirmAction.action',
//							params: {
//									jsonString:ids,
//									emp_id:Ext.util.Cookies.get('empSn')
//								},
//							callback : function(option, success, response) {
//								var flag = Ext.decode(response.responseText).result[0][0];
//								var flag_content = Ext.decode(response.responseText).result[0][1];
//								if (success) {
//									Ext.Msg.alert('提示', flag_content);
//									me.getYhCassetteVoucherInStore().load();
//									me.getYhCassetteVoucherDetailInStore().removeAll();
//								}
//							}
//						});
//					}
//				})) {}
	},
	selecttype:function(){
		var me = this;
		me.getEditAddYhCassetteVoucherIn().down('combo[name=acct_type]').store.remove(0);
		var type = me.getEditAddYhCassetteVoucherIn().down('combo[name=acct_type]').getValue();
		if (type==11){
			me.getEditAddYhCassetteVoucherIn().down('combo[name=cas_code]').setValue('Z');
			me.getEditAddYhCassetteVoucherIn().down('textfield[name=order_no]').setDisabled(false);
			me.getEditAddYhCassetteVoucherIn().down('combo[name=store_type]').setValue('1');//当为采购入库时，设置药盒种类为成品，医院不可用
			me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(true);
			me.view.down('grid').setDisabled(false);
		}else if (type==12){
			me.getEditAddYhCassetteVoucherIn().down('combo[name=cas_code]').setValue('');
			me.getEditAddYhCassetteVoucherIn().down('textfield[name=order_no]').setDisabled(true);
			me.getEditAddYhCassetteVoucherIn().down('combo[name=store_type]').setValue('2');//当为返回入库时，设置药盒种类为返回品，医院可用
			me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(false);
			me.view.down('grid').setDisabled(true);
//		}else if (type == 12){
//			me.getEditAddYhCassetteVoucherIn().down('combo[name=cas_code]').setValue('');
//			me.getEditAddYhCassetteVoucherIn().down('textfield[name=order_no]').setDisabled(true);
//			me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(false);
//			me.view.down('grid').setDisabled(true);
		}
	},
	selectacct:function(){
		var me = this;
		acct_type = me.getYhCassetteVoucherInList().down('combo[name=acct_type]').getValue();
		voucher_bdate = me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_bdate]').getRawValue();
		voucher_edate = me.getYhCassetteVoucherInList().down('datetimefield[name=voucher_edate]').getRawValue();
		confirm_flag = me.getYhCassetteVoucherInList().down('combo[name=confirm_flag]').getValue();
        var new_params = {acct_type: acct_type,voucher_bdate:voucher_bdate,voucher_edate:voucher_edate,confirm_flag:confirm_flag};
		if (acct_type == 11){
			me.getYhCassetteVoucherInStore().proxy.conn.url ='cassette/getCasVoucherOrderNoAction.action?jsonString='+new_params;
			store.load({params:{start:0, limit:100}});
		}
	},
	selectpurid:function(){
		var me = this,record = me.getYhCassettePurchaseInfoApprovedList().getSelectionModel().getSelection();
		var purchase_id = record[0].data.purchase_id;
		me.view.down('textfield[name=order_no]').setValue(purchase_id);
	},
	//确定导入
	importexcel : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var data = form.getValues();
			var voucherId = me.updateview.down('textfield[name=voucher_id]').getValue();
			var storeType = me.updateview.down('hidden[name=store_type]').getValue();
			var casCode = me.addcasview.casCode;
			var jsonData = Ext.JSON.encode(data);
			var submitUrl = 'cassette/saveCassetteVoucherDetailFromExcelAction.action';
			if (storeType == "2" || storeType == "3"){
				submitUrl = 'cassette/saveCassetteVoucherDetailCleanFromExcelAction.action';
			}			
			form.getForm().submit({
				clientValidation : true,
				url : submitUrl,
				params : {
					voucher_id : voucherId,
					casCode : casCode,
					jsonString : jsonData
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
//					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
//					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.addcasview.close();
					Ext.Msg.alert('提示', '导入成功');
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
		print : function(button) {
			var me = this;
			var records = me.getYhCassetteVoucherInList().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)) {
				Ext.Msg.alert('提示','请选择要打印的入库单！');
				return;
			}
			var confirmFlag = records[0].data['confirm_flag'];
			if(confirmFlag != '1') {
				Ext.Msg.alert('提示','只有已确认的入库单才能被打印！');
				return;
			}
			var param = {
				reportid : '080501',
				voucher_id : records[0].data['voucher_id']
			};
			
			var url = 'reportprint/toPrintAction.action';
			var para = '&paramJson=' + Ext.JSON.encode(param);
			window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
		},
		selectstore:function(){
			var me = this;
			var storetype = me.getEditAddYhCassetteVoucherIn().down('combo[name=store_type]').getValue();
			if (storetype=='1'){
				me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').reset();
				me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(true);
			}else if(storetype=='2'){
				me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(false);
			}else if(storetype=='3'){
				me.getEditAddYhCassetteVoucherIn().down('combo[name=cas_code]').setValue('L');
				me.getEditAddYhCassetteVoucherIn().down('selector[name=hosp_name]').setDisabled(true);
			}
		},
		confirmtype:function(){
			var me = this;
			var storetype = me.checkstoretypeview.down('radiogroup').getChecked()[0].inputValue;					
			var record = me.getYhCassetteVoucherInList().getSelectionModel().getLastSelected();
			record.data.store_type = storetype;
			var tmp = Ext.JSON.encode(record.data);
			if (Ext.Msg.confirm('提示', '确定选择的数据要确认入库吗   ？',
					function
					(btn) {
						if (btn == 'yes') {
							Ext.Ajax.request( {
								url : 'cassette/execProcCasConfirmAction.action',
								params: {
										jsonString:tmp,
										emp_id:Ext.util.Cookies.get('empSn')
									},
								callback : function(option, success, response) {
									var flag = Ext.decode(response.responseText).result[0][0];
									var flag_content = Ext.decode(response.responseText).result[0][1];
									if (success) {
										me.checkstoretypeview.close();
										Ext.Msg.alert('提示', flag_content);
										me.getYhCassetteVoucherInStore().load();
										me.getYhCassetteVoucherDetailInStore().removeAll();
									}
								}
							});
						}
					})) {}
		}
});