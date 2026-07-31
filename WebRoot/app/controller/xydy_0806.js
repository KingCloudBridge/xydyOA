Ext.define('XYDYOA.controller.xydy_0806', {
	extend : 'Ext.app.Controller',
	views : [ 'cassette.YhCassetteVoucherOutList','cassette.YhCassetteVoucherDetailOut','cassette.UpdateYhCassetteVoucherOutForm','cassette.EditUpdateYhCassetteVoucherOut','cassette.UpdateYhCassetteVoucherForm','cassette.EditAddYhCassetteVoucherDetailIn','cassette.EditAddYhCassetteVoucherOut','cassette.EditAddYhCassetteVoucherOutWin','cassette.YhCassetteShipOrderList','cassette.EditYhCassetteVoucherDetailOut','cassette.EditImportCassetteVoucherDetailExcel'],
	stores : [ 'YhCassetteVoucherOut','YhCasVoucherDetailOut','YhCassetteShipOrder','YhCassetteVoucherDetailFree','YhCassetteVoucherOutOrderNo'],
	models : [ 'YhCassetteVoucherOut','YhCasVoucherDetailOut','YhCassetteShipOrder','YhCassetteVoucherDetailFree','YhCassetteVoucherOutOrderNo'],
	requires : ['XYDYOA.store.AgencyAllData','XYDYOA.store.YhCasVoucherOutData','XYDYOA.store.YhCasOrderInfoData'],
	refs : [{
		ref : "yhCassetteVoucherOutList",
		selector : "yhcassettevoucheroutlist"
	},{
		ref : "editAddYhCassetteVoucherOut",
		selector : "editaddyhcassettevoucherout"
	},{
		ref : "updateYhCassetteVoucherForm",
		selector : "updateyhcassettevoucherform"
	},{
		ref : "yhCassetteShipOrderList",
		selector : "yhcassetteshiporderlist"
	},{
		ref : "editYhCassetteVoucherDetailOut",
		selector : "edityhcassettevoucherdetailout"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('yhcassettevoucheroutlist'));
		currModulePage.add(Ext.widget('yhcassettevoucherdetailout'));

		me.view = Ext.widget('editaddyhcassettevoucheroutwin');
		me.updateview = Ext.widget('editupdateyhcassettevoucherout');
//		me.addview = Ext.widget('editupdateyhcassettevoucher');
		me.addcasview = Ext.widget('edityhcassettevoucherdetailout');
		me.addfromexcelview = Ext.widget('editimportcassettevoucherdetailexcel');

		
		me.getYhCassetteVoucherOutList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhCassetteVoucherOutList().down('button[action=add]').on('click',me.add,me);
		me.getYhCassetteVoucherOutList().down('button[action=update]').on('click',me.update,me);
		me.getYhCassetteVoucherOutList().on('itemdblclick',me.loadview,me);
		me.getYhCassetteVoucherOutList().down('button[action=del]').on('click',me.del,me);
		me.getYhCassetteVoucherOutList().down('button[action=query]').on('click',me.query,me);
		me.getYhCassetteVoucherOutList().down('button[action=reset]').on('click',me.reset,me);
		me.getYhCassetteVoucherOutList().on('itemclick',me.loaddetail,me);
		me.getYhCassetteVoucherOutList().down('button[action=confirm]').on('click',me.confirm,me);
		me.getYhCassetteVoucherOutList().down('button[action=confirmcancel]').on('click',me.confirmcancel,me);
		me.getYhCassetteVoucherOutList().down('button[action=print]').on('click',me.print,me);

//		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('combo[name=acct_type]').on('select',me.selecttype,me);
		
		me.updateview.down('button[action=save]').on('click',me.save,me);
		me.updateview.down('button[action=add]').on('click',me.adddetail,me);
		me.updateview.down('button[action=del]').on('click',me.deldetail,me);
		me.updateview.down('button[action=import]').on('click',me.importdetail,me);

		me.addfromexcelview.down('filefield[name=excel]').on('change',me.importexcel,me);
		
		me.getYhCassetteShipOrderList().on('itemclick',me.selectorderno,me);
		
		me.addcasview.down('button[action=save]').on('click',me.savedetail,me);
		me.getEditAddYhCassetteVoucherOut().down('button[action=save]').on('click',me.save,me);
		me.getEditYhCassetteVoucherDetailOut().down('button[action=query]').on('click',me.querycas,me);
		me.getEditYhCassetteVoucherDetailOut().down('button[action=reset]').on('click',me.resetfree,me);
//		me.getUpdateYhCassetteVoucherForm().down('button[action=reset]').on('click',me.resetcas,me);
//	    me.getYhCassetteVoucherDetailOut().on('dblclick',me.loadadddetail,me);
//		me.addview.down('YhCassetteVoucherDetailOut').on('itemdblclick',me.loadadddetail,me)
		this.control({});
		me.getYhCassetteVoucherOutStore().on('beforeload', function (store, options) {
			acct_type = me.getYhCassetteVoucherOutList().down('combo[name=acct_type]').getValue();
			hosp_code = me.getYhCassetteVoucherOutList().down('selector[name=hosp_code]').hiddenEl.getValue();
			voucher_bdate = me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_bdate]').getRawValue();
			voucher_edate = me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_edate]').getRawValue();
			store_type =  me.getYhCassetteVoucherOutList().down('combo[name=store_type]').getValue();
			confirm_flag = me.getYhCassetteVoucherOutList().down('combo[name=confirm_flag]').getValue();
	        var new_params = {acct_type: acct_type,hosp_code:hosp_code,voucher_bdate:voucher_bdate,voucher_edate:voucher_edate,store_type:store_type,confirm_flag:confirm_flag};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getYhCassetteVoucherDetailFreeStore().on('beforeload', function (store, options) {
			 var vane = me.getEditYhCassetteVoucherDetailOut().down('textfield[name=vane]').getValue();
			 var casCode = me.getEditYhCassetteVoucherDetailOut().down('displayfield[name=cas_code]').getValue();
			 var store_type = me.getEditYhCassetteVoucherDetailOut().down('displayfield[name=store_type]').getValue();
			 var new_params = {vane: vane,casCode:casCode,store_type:store_type}; 
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	refresh:function(button){
		var me = this;
		var cass_list = {"voucher_id":0};
		me.getYhCassetteVoucherOutList().down('combo[name=acct_type]').reset();
		me.getYhCassetteVoucherOutList().down('combo[name=confirm_flag]').reset();
		me.getYhCassetteVoucherOutList().down('selector[name=hosp_code]').setValue('')
		me.getYhCassetteVoucherOutList().down('selector[name=hosp_code]').hiddenEl.setValue('');
		me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_bdate]').reset();
		me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_edate]').reset();
		me.getYhCassetteVoucherOutStore().load();
		me.getYhCasVoucherDetailOutStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getYhCasVoucherDetailOutStore().load();
	},
	add: function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('datetimefield[name=voucher_date]').setValue(new Date());//刷新时间
		me.getYhCassetteShipOrderStore().load();
		
		me.view.show();
	},
	update: function(button) {
		var me = this;
		record = me.getYhCassetteVoucherOutList().getSelectionModel().getLastSelected();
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
		var acct_type = me.updateview.down('hidden[name=acct_type]').getValue();
		var order_no = me.updateview.down('combo[name=order_no]').getValue();
		var cas_code = me.updateview.down('hidden[name=cas_code]').getValue();
		if (acct_type ==20){
			me.updateview.down('combo[name=order_no]').setDisabled(false);
		}else{
			me.updateview.down('combo[name=order_no]').setDisabled(true);
			me.updateview.down('combo[name=hosp_code]').setDisabled(true);
		}
		me.updateview.show();
	},
	loaddetail: function(grid,record) {
		var me = this;
		var cass_list = {"voucher_id":record.get('voucher_id')};
		
		me.getYhCasVoucherDetailOutStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhCasVoucherDetailOutStore().loadPage(1);
	},
	query : function(button) {
//		var me = this;
//		me.getYhCassetteVoucherOutStore().currentPage=1;
//		me.getYhCassetteVoucherOutStore().load();
		var me = this;
		acct_type = me.getYhCassetteVoucherOutList().down('combo[name=acct_type]').getValue();
		me.getYhCassetteVoucherOutStore().currentPage=1;
		me.getYhCassetteVoucherOutStore().load();
	},
	//重置查询数据
	reset : function(button) {
		var me = this;
		me.getYhCassetteVoucherOutList().down('combo[name=acct_type]').reset();
		me.getYhCassetteVoucherOutList().down('combo[name=confirm_flag]').reset();
		me.getYhCassetteVoucherOutList().down('selector[name=hosp_code]').setValue('');
		me.getYhCassetteVoucherOutList().down('selector[name=hosp_code]').hiddenEl.setValue('');
		me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_bdate]').reset();
		me.getYhCassetteVoucherOutList().down('datetimefield[name=voucher_edate]').reset();
	},
	save:  function(button) {
		var me = this, win = button.up('window'); 
		form = win.down('form');
		var data = form.getValues();
		data.opt_emp = Ext.util.Cookies.get('empSn');
		var jsonData = Ext.JSON.encode(data);
		if (data.acct_type=="20"&&data.order_no==""){
			Ext.Msg.alert('提示','请选择订单！');
			return;
		}
		if (data.acct_type=="20"){
			records = me.getYhCassetteShipOrderList().getSelectionModel().getSelection();
			var myDate = new Date();
//			myDate.toLocaleString().split('/').join('-');  
			for(var i = 0; i < records.length; i = i + 1)
			{
				records[i].data['acct_type']='20';
//				records[i].data['store_type']='1';
				records[i].data['voucher_date']=timeFormat(myDate);
				records[i].data['opt_emp']=Ext.util.Cookies.get('empSn');
				
				delete records[i].data['agency_name'];
				delete records[i].data['cassette_name'];
				delete records[i].data['hosp_code'];
				delete records[i].data['remark'];
				delete records[i].data['req_id'];
				delete records[i].data['confirm_date'];
				var tmp = Ext.JSON.encode(records[i].data);
				form.getForm().submit({
					clientValidation: true,
					url: (win.saveOrUpdate=='1')?'cassette/updateYhCasVoucherOutAction.action':'cassette/saveYhCasVoucherOutAction.action',
					params: {
							jsonString: tmp
						},
					method: 'POST',
					waitMsg: '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						win.down('form').reset();
						win.close();
						me.getYhCassetteVoucherOutStore().load();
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
			}
		}else{
			form.getForm().submit({
				clientValidation: true,
				url: (win.saveOrUpdate=='1')?'cassette/updateYhCasVoucherOutAction.action':'cassette/saveYhCasVoucherOutAction.action',
				params: {
						jsonString: jsonData
					},
				method: 'POST',
				waitMsg: '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//					win.down('form').reset();
					win.close();
					me.getYhCassetteVoucherOutStore().load();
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
		}
	},
	del: function(button) {
		var me = this, 
		records = me.getYhCassetteVoucherOutList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if(records[0].data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的出库单不能被删除！');
			return;
		}
		var data = records[0].data;
		delete data['gue_flag'];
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
					me.getYhCassetteVoucherOutStore().remove(records);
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
//		var me = this;
//		me.updateview.saveOrUpdate = '1';
//		me.updateview.down('form').loadRecord(record);
//		me.updateview.show();
		var me = this;
		me.updateview.saveOrUpdate = '1';
		me.updateview.down('form').loadRecord(record);
		if(record.data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的出库单不能被更改！');
			return;
		}
		var acct_type = me.updateview.down('hidden[name=acct_type]').getValue();
		var order_no = me.updateview.down('combo[name=order_no]').getValue();
		var cas_code = me.updateview.down('hidden[name=cas_code]').getValue();
		if (acct_type ==20){
			me.updateview.down('combo[name=order_no]').setDisabled(false);
		}else{
			me.updateview.down('combo[name=order_no]').setDisabled(true);
			me.updateview.down('combo[name=hosp_code]').setDisabled(true);
		}
		me.updateview.show();
	},
	adddetail:function(button){
		var me = this;
		var voucher_id = me.updateview.down('textfield[name=voucher_id]').getValue();
		var cas_code = me.updateview.down('hidden[name=cas_code]').getValue();
		var store_type = me.updateview.down('hidden[name=store_type]').getValue();
		me.addcasview.voucherId = voucher_id;
		me.addcasview.down('displayfield[name=store_type]').setValue(store_type);
		me.addcasview.down('displayfield[name=cas_code]').setValue(cas_code);
		me.getYhCassetteVoucherDetailFreeStore().load(1);
		me.addcasview.show();
	},
	savedetail:function(button){
		var me = this, win = button.up('window');
		form = win.down('form');
		var cassettes =  me.addcasview.down('grid').getSelectionModel().getSelection();
		
		if(Ext.isEmpty(cassettes))
			return;
		
//		data['voucher_id'] = me.addcasview.voucherId;
		var voucher_id =  me.addcasview.voucherId;
		var cas_code = me.addcasview.down('displayfield[name=cas_code]').getValue();
		var ids = '';
		for(var i = 0; i < cassettes.length; i = i + 1)
		{
			var index = me.getYhCassetteVoucherDetailFreeStore().findExact('cas_id',cassettes[i].data['cas_id']);
			if(index != -1){//判断是否添加重复药盒
				ids += cassettes[i].data.cas_id + ' ';
			}
		}
		if(ids == '')
		{
			Ext.Msg.alert('提示','所选药盒全部已经存在！');
			return;
		}
		
		form.getForm().submit({
			clientValidation: true,
			url: 'cassette/addYhCasVoucherDetailOtherOutAction.action',
			params: {
					voucher_id : voucher_id,
					id : ids,
					casCode : cas_code
				},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>添加药盒成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getYhCasVoucherDetailOutStore().loadPage(1);
			},
			failure : function(form, action) {
				if (action.failureType == 'server') {
					alert('保存失败,服务器端错误');
				}
				if (action.failureType == 'connect') {
					alert('指定路径连接错误!');
				}
				if (action.failureType == 'client') {
					alert( '数据错误，非法提交');
				}
			}
			})
	},
	deldetail:function(button){
		var me = this, win = button.up('window'),
		records = me.updateview.down('grid').getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要删除的药盒！');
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
					me.getYhCasVoucherDetailOutStore().loadPage(1);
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
		var vane = me.getEditYhCassetteVoucherDetailOut().down('textfield[name=vane]').getValue();
		me.getYhCassetteVoucherDetailFreeStore().currentPage=1;
		me.getYhCassetteVoucherDetailFreeStore().load();
	},
	resetfree : function(button){
		var me = this;
		var vane = me.getEditYhCassetteVoucherDetailOut().down('textfield[name=vane]').reset();
		me.getYhCassetteVoucherDetailFreeStore().currentPage=1;
		me.getYhCassetteVoucherDetailFreeStore().load();
	},
	resetcas : function(button) {
		var me = this;
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=vane]').setValue('');
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_name]').setValue('');
		me.getUpdateYhCassetteVoucherForm().down('textfield[name=drug_code]').setValue('');
		me.getYhCassetteVoucherDetailAllStore().on('beforeload', function (store, options) {
			var cass_list = {"vane":'',"drug_name":'',"drug_code": ''};
	        var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getYhCassetteVoucherDetailAllStore().currentPage=1;
		me.getYhCassetteVoucherDetailAllStore().load();
	},
	selecttype:function(){
		var me = this;
		var type = me.getEditAddYhCassetteVoucherOut().down('combo[name=acct_type]').getValue();
		if (type==20){
			me.getEditAddYhCassetteVoucherOut().down('textfield[name=order_no]').setDisabled(false);
			me.getEditAddYhCassetteVoucherOut().down('combo[name=store_type]').setValue('1');//当为发货出库时，设置药盒种类为成品
			me.view.down('grid').setDisabled(false);
		}else{
			me.getEditAddYhCassetteVoucherOut().down('textfield[name=order_no]').setDisabled(true);
			me.getEditAddYhCassetteVoucherOut().down('combo[name=store_type]').setValue('2');//当为报残出库时，设置药盒种类为成品
			me.view.down('grid').setDisabled(true);
		};
	},
	confirm: function(button) {
		var me = this;
		var records = me.getYhCassetteVoucherOutList().getSelectionModel().getSelection();
		var record = me.getYhCassetteVoucherOutList().getSelectionModel().getLastSelected();
		var ids = '';
		for(var i = 0; i < records.length; i = i + 1)
		{
			if(records[i].data.confirm_flag == '1'){
				Ext.Msg.alert('提示','已审核的出库单不能再次确认！');
				return;
			}
//			var index = me.getCassetteOrderDetailStore().findExact('item_id',record[i].data['item_id']);
			ids += records[i].data.voucher_id + ' ';
		}
//		var record = me.getYhCassetteVoucherOutList().getSelectionModel().getLastSelected();
		var voucheroutstore=me.getYhCassetteVoucherOutStore();
		voucheroutstore.clearFilter();
		if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要确认的订单！<br/><span style = "color : #C00000; font-weight : bold;">成品药盒暂不支持取消审核！</span>');
				return;
		}
//		if(record.get('confirm_flag') == '1') {
//			Ext.Msg.alert('提示','已审核的订单不能再次确认！');
//			return;
//		}
		if (Ext.Msg.confirm('提示', '确定选择的数据要出库吗   ？', function	(btn) { if (btn == 'yes') {
			Ext.Ajax.request( {
				url : 'cassette/execProcCasOutConfirmAction.action',
				params: {
//						voucher_id:record.get('voucher_id'),
						jsonString:ids,
						emp_id:Ext.util.Cookies.get('empSn')
					},
				callback : function(option, success, response) {
					var flag = Ext.decode(response.responseText).result[0][0];
					var flag_content = Ext.decode(response.responseText).result[0][1];
					if (success) {
						Ext.Msg.alert('提示', flag_content);
						me.getYhCassetteVoucherOutStore().load();
						me.getYhCasVoucherDetailOutStore().load();
					}
				}
			});
		}}));
	},
	confirmcancel: function(button) {
		var me = this;
		var record = me.getYhCassetteVoucherOutList().getSelectionModel().getLastSelected();
		var voucheroutstore=me.getYhCassetteVoucherOutStore();
		voucheroutstore.clearFilter();
		if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要确认的出库单！');
				return;
			}
		if(record.get('confirm_flag') == '0') {
			Ext.Msg.alert('提示','请选择已审核的出库单！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定取消审核吗？<br/><span style = "color : #C00000; font-weight : bold;">成品药盒暂不支持取消审核！</span>', function	(btn) { if (btn == 'yes') {
			Ext.Ajax.request( {
				url : 'cassette/execProcCasOutConfirmCancelAction.action',
				params: {
						voucher_id:record.get('voucher_id'),
						emp_id:Ext.util.Cookies.get('empSn')
					},
				callback : function(option, success, response) {
					var flag = Ext.decode(response.responseText).result[0][0];
					var flag_content = Ext.decode(response.responseText).result[0][1];
					if (success) {
						Ext.Msg.alert('提示', flag_content);
						me.getYhCassetteVoucherOutStore().load();
						me.getYhCasVoucherDetailOutStore().load();
					}
				}
			});
		}}));
	},
	selectorderno:function(){
		var me = this,record = me.getYhCassetteShipOrderList().getSelectionModel().getSelection();
		var order_no = record[0].data.order_no;
		var cas_code = record[0].data.cas_code;
		var asm_id = record[0].data.asm_id;
		var acct_type = me.view.down('combo[name=acct_type]').getValue();
		var store_type = record[0].data.store_type;
		var cass_list = {"order_no":order_no	}
		if (acct_type == '20'){
			Ext.Ajax.request( {
				url : 'cassette/getCasVoucherOutOrderNoAction.action',
				params: {jsonString : Ext.JSON.encode(cass_list)},
				callback : function(option, success, response) {
					var qty_value = Ext.decode(response.responseText).result[0];
					if (success && qty_value>=1) {
						Ext.Msg.show({
						    title:'提示',
						    msg: '订单编号为"'+order_no+'"的订单有已经生成的药盒出库单，是否继续？',
						    buttons: Ext.Msg.YESNO,
						    icon: Ext.Msg.QUESTION,
						    fn: function(btn) {
								if (btn === 'yes') {
						            me.view.down('textfield[name=order_no]').setValue(order_no);
									me.view.down('combo[name=cas_code]').setValue(cas_code);
									me.view.down('textfield[name=asm_id]').setValue(asm_id);
						        } 
						        if (btn === 'no') {
						            me.view.down('textfield[name=order_no]').reset();
									me.view.down('combo[name=cas_code]').reset();
									me.view.down('textfield[name=asm_id]').reset();
						        } 
						    }
						});
					}
				}
			});
            me.view.down('textfield[name=order_no]').setValue(order_no);
			me.view.down('combo[name=cas_code]').setValue(cas_code);
			me.view.down('textfield[name=asm_id]').setValue(asm_id);
			me.view.down('combo[name=store_type]').setValue(store_type);
		}
	},
	print : function(button) {
		var me = this;
		var records = me.getYhCassetteVoucherOutList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要打印的出库单！');
			return;
		}
//		var confirmFlag = records[0].data['confirm_flag'];
//		if(confirmFlag != '1') {
//			Ext.Msg.alert('提示','只有已确认的入库单才能被打印！');
//			return;
//		}
		var param = {
			reportid : '080601',
			voucher_id : records[0].data['voucher_id']
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	//显示导入页面
	importdetail:function(button){
		var me = this;
		me.addfromexcelview.casCode = me.updateview.down('hidden[name=cas_code]').getValue();
		me.addfromexcelview.down('displayfield[name=cas_code]').setValue(me.addfromexcelview.casCode);
		me.addfromexcelview.show();
	},
	//确定导入
	importexcel : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var data = form.getValues();
			var voucherId = me.updateview.down('textfield[name=voucher_id]').getValue();
			var casCode = me.addfromexcelview.casCode;
			var jsonData = Ext.JSON.encode(data);
			
			form.getForm().submit({
				clientValidation : true,
				url : 'cassette/saveCassetteVoucherDetailCleanFromExcelAction.action',
				params : {
					voucher_id : voucherId,
					casCode : casCode,
					jsonString : jsonData
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					Ext.Msg.alert('提示', '导入成功');
					me.addfromexcelview.close();
					me.getYhCasVoucherDetailOutStore().loadPage(1);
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
		}
});
function timeFormat(time) {
    var d = new Date(time);
 
    var year = d.getFullYear();       //年  
    var month = d.getMonth() + 1;     //月  
    var day = d.getDate();            //日  
 
    var hh = d.getHours();            //时  
    var mm = d.getMinutes();          //分  
    var ss = d.getSeconds();           //秒  
 
    var clock = year + "-";
 
    if (month < 10)
        clock += "0";
 
    clock += month + "-";
 
    if (day < 10)
        clock += "0";
 
    clock += day + " ";
 
    if (hh < 10)
        clock += "0";
 
    clock += hh + ":";
    if (mm < 10) clock += '0';
    clock += mm + ":";
 
    if (ss < 10) clock += '0';
    clock += ss;
    return (clock);
}