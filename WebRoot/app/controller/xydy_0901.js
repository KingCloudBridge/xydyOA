Ext.define('XYDYOA.controller.xydy_0901',{
	extend: 'Ext.app.Controller',
	views: ['part.YhPartVoucherIn','part.EditAddYhPartVoucherIn','part.YhPartVoucherDetailIn',
			'part.EditUpdateYhPartVoucherIn','part.UpdateYhPartVoucherInForm',
			'part.EditAddYhPartVoucherDetailIn','part.ImportExcel'],
	stores: ['YhPartVoucherIn','YhPartVoucherDetailIn','YhPartPurchaseInfoByID','YhPartGGType'],
	models: ['YhPartVoucherIn','YhPartVoucherDetailIn','YhPartPurchaseInfoByID','Public'],
	requires : ['XYDYOA.store.YhpartinfoData',
				'XYDYOA.store.YhPartVoucherInData'],
	refs: [{
		ref: "yhPartVoucherIn",
		selector: "yhpartvoucherin"
	},{
		ref: "yhPartVoucherDetailIn",
		selector: "yhpartvoucherdetailin"
	},{
		ref: "updateYhPartVoucherInForm",
		selector: "updateyhpartvoucherinform"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('yhpartvoucherin'));
		currModulePage.add(Ext.widget('yhpartvoucherdetailin'));
//		currModulePage.add(Ext.widget('updateyhpartvoucherinform'));
		me.view = Ext.widget('editaddyhpartvoucherin');
		me.updateview = Ext.widget('editupdateyhpartvoucherin');
		me.ljaddview = Ext.widget('editaddyhpartvoucherdetailin');
		me.excelview = Ext.widget('importexcel');
		
		me.getYhPartVoucherIn().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhPartVoucherIn().down('button[action=add]').on('click',me.add,me);
		me.getYhPartVoucherIn().down('button[action=update]').on('click',me.update,me);
		me.getYhPartVoucherIn().down('button[action=del]').on('click',me.del,me);
		me.getYhPartVoucherIn().on('itemdblclick',me.loadview,me);
		me.getYhPartVoucherIn().down('button[action=query]').on('click',me.query,me);
		me.getYhPartVoucherIn().down('button[action=reset]').on('click',me.reset,me);
		me.getYhPartVoucherIn().on('itemclick',me.loaddetail,me);
		me.getYhPartVoucherIn().down('button[action=affirm]').on('click',me.affirm,me);
		me.getYhPartVoucherIn().down('button[action=print]').on('click',me.print,me);
		
		me.getYhPartVoucherIn().view.on('beforerefresh',me.beforevrefresh,me);
		me.getYhPartVoucherIn().view.on('refresh',me.vrefresh,me);
		me.getYhPartVoucherDetailIn().view.on('beforerefresh',me.beforevrefresh,me);
		me.getYhPartVoucherDetailIn().view.on('refresh',me.vrefresh,me);
		
		me.getYhPartVoucherIn().on('itemmouseenter',me.showlogts,me);
		
		me.getYhPartVoucherIn().down('datefield[name=jz_date]').on('change',me.jz_date_auto,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('combo[name=acct_type]').on('change',me.showpurchase,me);
		
		me.updateview.down('button[action=add]').on('click',me.update_add,me);
		me.updateview.down('button[action=del]').on('click',me.update_del,me);
		me.updateview.down('button[action=save]').on('click',me.save,me);
		me.updateview.down('button[action=input]').on('click',me.input,me);
		me.updateview.down('textfield[name=part_voucher_no]').on('boxready',me.showupdatelogts,me);
		
		me.ljaddview.down('combo[name=part_code]').on('change',me.changemc,me);
		me.ljaddview.down('button[action=save]').on('click',me.ljsave,me);
		me.ljaddview.down('combo[name=part_spec]').on('change',me.maxqty,me);

		me.excelview.down('filefield[name=excel]').on('change',me.importexcel,me);
		
		me.updateview.down('yhpartvoucherdetailin').on('edit', me.sync, me);
		me.updateview.down('yhpartvoucherdetailin').on('beforeedit', me.beforesync, me);
//		this.control({
//		})
	},
	refresh: function(button) {
		var me = this;
		me.getYhPartVoucherInStore().load();
		me.getYhPartVoucherDetailInStore().removeAll();
	},
	
	query: function(button) {
		var me = this;
		var ks_date = me.getYhPartVoucherIn().down('datefield[name=ks_date]').getValue();
		var jz_date = me.getYhPartVoucherIn().down('datefield[name=jz_date]').getValue();
		jz_date.setHours(23);
		jz_date.setMinutes(59);
		jz_date.setSeconds(59);
		var confirm_type = me.getYhPartVoucherIn().down('combo[name=confirm_type]').getValue();
		
		if (ks_date == null){
			ks_date = '';
		}
		if (jz_date == null){
			jz_date = '';
		}
		if (confirm_type == null){
			confirm_type = '';
		}
		me.getYhPartVoucherInStore().on('beforeload',function(store,options){
				var cass_list = {"ks_date":ks_date,
								"jz_date":jz_date,
								"confirm_type": confirm_type};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
			 me.getYhPartVoucherInStore().loadPage(1);
	},
	
	reset: function(button) {
		var me = this;
		me.getYhPartVoucherIn().down('datefield[name=ks_date]').reset();
		me.getYhPartVoucherIn().down('datefield[name=jz_date]').reset();
		me.getYhPartVoucherIn().down('combo[name=confirm_type]').reset();
	},
	
	add: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加零件入库单</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		Ext.Ajax.request( {
			url : 'cassette/queryyhpartvoucherinidAction.action',
			callback : function(option, success, response) {
				if (success) {
					me.view.down('textfield[name=part_voucher_no]').setValue(Ext.decode(response.responseText).id);
				}
			}
		});
		me.view.show();
	},
	
	update: function(button) {
		var me = this;
//		me.view.setTitle('<span class="commoncss">添加零件入库</span>');
		record = me.getYhPartVoucherIn().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要修改的数据！');
				return;
			}
		if (record.get('confirm_flag')=='1'){
			me.not_affirm();
			me.getYhPartVoucherDetailIn().style.color="#FF0000";
		} else {
			me.allow_affirm();
		}
		me.updateview.saveOrupdate = '1';
		me.updateview.down('form').loadRecord(record);
		me.updateview.show();
	},
	
	loadview: function(grid,record) {
		var me = this;
//		me.view.setTitle('<span class="commoncss">修改零件入库</span>');
		me.updateview.saveOrUpdate = '1';
		if (record.get('confirm_flag')=='1'){
			me.not_affirm();
		} else {
			me.allow_affirm();
		}
		me.updateview.down('form').loadRecord(record);
		me.updateview.show();
	},
	
	loaddetail: function(grid,record) {
		var me = this;
		var cass_list = {"pv_id":record.get('part_voucher_id')};
		pv_id = record.get('part_voucher_id');
		pv_flag = record.get('confirm_flag');
		me.getYhPartVoucherDetailInStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhPartVoucherDetailInStore().loadPage(1);
	},
	
	save:  function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		if (data.acct_type == '11'&&win.saveOrUpdate=='0'){
			var record =form.down('grid').getSelectionModel().getSelection();
			if (Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请先选择订单，再保存！');
				return;
			}
			var pu_id = record[0].get('purchase_id');
		}
		var myDate = new Date();
		data.part_voucher_date = data.part_voucher_date+' '+myDate.getHours()+':'+myDate.getMinutes()+':'+myDate.getSeconds()
		data.opt_emp = Ext.util.Cookies.get('empSn');
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url: (win.saveOrUpdate=='1')?'cassette/updateyhpartvoucherinAction.action':'cassette/saveyhpartvoucherinAction.action',
			params: {
					jsonString: jsonData,
					id: pu_id
				},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getYhPartVoucherInStore().load();
//				me.refresh();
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
			var me = this, records = me.getYhPartVoucherIn().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)){
				Ext.Msg.alert('提示','请选择要删除的数据！');
				return;
			}
			if (records[0].get('confirm_flag') == '1') {
				Ext.Msg.alert('提示','订单已确认，不能删除！');
				return;
			}
			var data = records[0].data;
			delete data['acct_name'];
			var jsonData = Ext.JSON.encode(data);
			if (Ext.Msg.confirm('提示', '确定你选择的(入库单编号：'+records[0].get('part_voucher_no')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
				var requestConfig = {
				clientValidation : true,
				url : 'cassette/delyhpartvoucherinAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getYhPartVoucherInStore().remove(records);
						me.getYhPartVoucherDetailInStore().removeAll();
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
		
	update_add: function(button) {
		var me = this;
		me.ljaddview.saveOrUpdate = '0';
		me.ljaddview.down('form').form.reset();
		me.ljaddview.show();
	},
	
	update_del: function(button) {
		var me = this, records = button.up('window').down('yhpartvoucherdetailin').getSelectionModel().getSelection();
			if (Ext.isEmpty(records)){
				Ext.Msg.alert('提示','请选择要删除的数据！');
				return;
			}
			var data = records[0].data;
		
			if (Ext.Msg.confirm('提示', '确定你选择的(排序：'+records[0].get('item_id')+')(零件类型名称：'+records[0].get('part_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
				delete data['part_name'];
				var jsonData = Ext.JSON.encode(data);
				var requestConfig = {
				clientValidation : true,
				url : 'cassette/delyhpartvoucherdetailinAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getYhPartVoucherDetailInStore().remove(records);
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
	
	changemc: function(combo, nv,ov, eOpts) {
		var me = this;
		var cityCombo = combo.up().down('combo[name=part_spec]');
		cityCombo.clearValue();
		
		var part_code = combo.getValue();
		var cass_list = {"part_code":part_code};
		me.getYhPartGGTypeStore().on('beforeload',function(store,options) {
		var new_params = { jsonString : Ext.JSON.encode(cass_list)};
        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhPartGGTypeStore().loadPage(1);
	},
	
	ljsave: function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		data.part_voucher_id = pv_id;
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url: (win.saveOrUpdate=='1')?'cassette/updateyhpartvoucherdetailinAction.action':'cassette/saveyhpartvoucherdetailinAction.action',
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
				me.getYhPartVoucherDetailInStore().load();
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
	
	affirm: function(button) {
		var me = this;
		record = me.getYhPartVoucherIn().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要确认的数据！');
				return;
			}
		if (Ext.Msg.confirm('提示', '确定要执行零件入库单审核吗？（入库单编号：'+record.get('part_voucher_no')+'）',
				function

				(btn) {
					if (btn == 'yes') {
						Ext.Ajax.request( {
							url : 'cassette/affirmyhpartvoucherinidAction.action',
							params: {
									part_voucher_id:record.get('part_voucher_id'),
									emp_id:Ext.util.Cookies.get('empSn')
								},
							callback : function(option, success, response) {
								var flag = Ext.decode(response.responseText).result[0][0];
								var flag_content = Ext.decode(response.responseText).result[0][1];
								if (success) {
//									if (flag != 1) {
										Ext.Msg.alert('提示', flag_content);
//									}
									me.getYhPartVoucherInStore().load();
									me.getYhPartVoucherDetailInStore().removeAll();
								}
							}
						});
					}
				})) {}
	},
	
	jz_date_auto: function() {
		var me = this;
		var jzdate = me.getYhPartVoucherIn().down('datefield[name=jz_date]').getValue();
		jzdate.setHours(23);
		jzdate.setMinutes(59);
		jzdate.setSeconds(59);
		me.getYhPartVoucherIn().down('datefield[name=jz_date]').setValue(jzdate);
	},
	
	not_affirm: function() {
		var me = this;
		me.updateview.setTitle('<span class="commoncss">查看入库单</span>');
		
		me.updateview.down('button[action=save]').setDisabled(true);
		me.updateview.down('button[action=add]').setDisabled(true);
		me.updateview.down('button[action=del]').setDisabled(true);
		
//		me.updateview.down('textfield[name=part_voucher_no]').setReadOnly(true);
		me.updateview.down('textfield[name=part_voucher_date]').setReadOnly(true);
		me.updateview.down('combo[name=acct_type]').setReadOnly(true);
		me.updateview.down('textfield[name=remark]').setReadOnly(true);
		
//		me.updateview.down('textfield[name=part_voucher_no]').setFieldStyle('color:black;background:transparent;');
		me.updateview.down('textfield[name=part_voucher_date]').setFieldStyle('color:black;background:transparent;');
		me.updateview.down('combo[name=acct_type]').setFieldStyle('color:black;background:transparent;');
		me.updateview.down('textfield[name=remark]').setFieldStyle('color:black;background:transparent;');
//		Ext.Msg.alert('提示','订单已确认，数据将不能修改！点击确定查看详细信息');
		
	},
	
	allow_affirm: function() {
		var me = this;
		me.updateview.setTitle('<span class="commoncss">修改入库单</span>');
		
		me.updateview.down('button[action=save]').setDisabled(false);
		me.updateview.down('button[action=add]').setDisabled(false);
		me.updateview.down('button[action=del]').setDisabled(false);
		
//		me.updateview.down('textfield[name=part_voucher_no]').setReadOnly(false);
		me.updateview.down('textfield[name=part_voucher_date]').setReadOnly(false);
		me.updateview.down('combo[name=acct_type]').setReadOnly(false);
		me.updateview.down('textfield[name=remark]').setReadOnly(false);
		
//		me.updateview.down('textfield[name=part_voucher_no]').setFieldStyle('color:black;background:white;');
		me.updateview.down('textfield[name=part_voucher_date]').setFieldStyle('color:black;background:white;');
		me.updateview.down('combo[name=acct_type]').setFieldStyle('color:black;background:white;');
		me.updateview.down('textfield[name=remark]').setFieldStyle('color:black;background:white;');
	},
	
	maxqty:function() {
		var me = this;
		var part_code = me.ljaddview.down('combo[name=part_code]').getValue();
		var part_spec = me.ljaddview.down('combo[name=part_spec]').getValue();
		var cass_list = {"part_code":part_code,
						 "part_spec":part_spec,
						 "part_voucher_id":pv_id
			}
		if (Ext.isEmpty(part_code)){
			return;
		}
		if (Ext.isEmpty(part_spec)){
			return;
		}
		Ext.Ajax.request( {
			url : 'cassette/getyhpartacctdetailacctqtyAction.action',
			params: {jsonString : Ext.JSON.encode(cass_list)},
			callback : function(option, success, response) {
				var qty_value = Ext.decode(response.responseText).result[0];
				if (success) {
					me.ljaddview.down('numberfield[name=part_qty]').reset();
					me.ljaddview.down('displayfield[name=qty_max]').setValue('该零件现有库存数量为：'+qty_value);
				}
			}
		});
		Ext.Ajax.request( {
			url : 'cassette/getYhSaveRepeatAction.action',
			params: {jsonString : Ext.JSON.encode(cass_list)},
			callback : function(option, success, response) {
//				me.ljaddview.down('displayfield[name=repeat]').reset();
				var repeat_value = Ext.decode(response.responseText).result[0];
				if (repeat_value !=0) {
					Ext.Msg.alert('提示','该零件已经存在，请重新选择！');
//					me.ljaddview.down('displayfield[name=repeat]').setValue('该零件已经存在，请重新选择！');
					me.ljaddview.down('button[action=save]').setDisabled(true);
				} else {
//					me.ljaddview.down('displayfield[name=repeat]').setValue('点击添加将会保存！');
					me.ljaddview.down('button[action=save]').setDisabled(false);
				}
			}
		});
	},
	
	showlogts: function(field,record, t){
		Ext.QuickTips.init(); 
//		Ext.apply(Ext.tip.QuickTipManager.getQuickTip(), {
//		    maxWidth: 200,
//		    minWidth: 100,
//		    showDelay: 1000      // 锁定目标后显示1000毫秒
//		});
		if (record.get('confirm_flag') == '1'){
			Ext.QuickTips.register({ 
                 target : field.el,
                 title: '提示',
                 text : "双击可查看订单详情，但不可修改，如有错误，请用出库的方法解决",
                 showDelay: 1000,
                 dismissDelay: 2000
            })  
		} else {
		   	Ext.QuickTips.register({ 
                 target : field.el, 
                 title: '提示',
                 text : "双击可修改订单详情",
                 showDelay: 1000,
                 dismissDelay: 2000
            })  
		}
	},
	
	showupdatelogts: function(field,record, t){
		Ext.QuickTips.init(); 
		Ext.QuickTips.register({ 
             target : field.el,
             title: '提示',
             text : "编号只能由字母和数字组成,且不能超过24位！",
             showDelay: 1000
//             dismissDelay: 2000
        })  
	},
	
	
	beforevrefresh : function(v) {
	    v.scrollTop = v.el.dom.scrollTop;  
	    v.scrollHeight = v.el.dom.scrollHeight;  
    },
    
    vrefresh : function(v) {
 		v.el.dom.scrollTop = v.scrollTop  
                            + (v.scrollTop == 0 ? 0 : v.el.dom.scrollHeight  - v.scrollHeight);  
                },
     
    input: function(button) {
    	var me = this;
    	me.excelview.setTitle('<span class="commoncss">导入零件数据</span>');
    	me.excelview.down('textfield').setFieldLabel('导入零件数据');
    	me.excelview.show();
    },
    
    importexcel : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var data = form.getValues();
			var record = me.getYhPartVoucherIn().getSelectionModel().getLastSelected();
			var reqId = record.get('part_voucher_id');
			var jsonData = Ext.JSON.encode(data);
			
			form.getForm().submit({
				clientValidation : true,
				url : 'cassette/savePartExcelAction.action',
				params : {
					jsonString : jsonData,
					id : reqId
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//					var reqId = Ext.JSON.decode(action.response.responseText).reqId;
					
//					me.casetteorderdetailview.down('hiddenfield[name=req_id]').setValue(reqId);
//					me.getCassetteOrderDetailStore().on('beforeload', function (store, options) {
//				        var new_params = {reqId: reqId};
//				        Ext.apply(store.proxy.extraParams, new_params);
//				    });
					
					Ext.Msg.alert('提示', '导入成功');
					me.excelview.close();
					me.getYhPartVoucherDetailInStore().load();	
				},
				failure : function(form, action) {
					Ext.Msg.alert('提示', '导入失败');
					me.excelview.close();
					var msg = Ext.decode(action.response.responseText);
					if (msg.message != ''){
						Ext.Msg.alert('提示', msg.message);
					}
					else if (action.failureType == 'server') {
						Ext.Msg.alert('提示', '保存失败,服务器端错误');
					}
					else if (action.failureType == 'connect') {
						Ext.Msg.alert('连接错误', '指定路径连接错误!');
					}
					else if (action.failureType == 'client') {
						Ext.Msg.alert('提示', '数据错误，非法提交');
					}
					
				}
			
			});
		},
		
		showpurchase: function() {
			var me = this;
			var flag = me.view.down('combo[name=acct_type]').getValue();
			if (flag == '11'){
				me.view.down('grid').setVisible(true);
			} else {
				me.view.down('grid').setVisible(false);
			}
		},
		
		sync : function(editor, table, td, cellIndex, record, tr, rowIndex, e) {
			var me = this;
			var cassette = table.record;
			var data = cassette.data;
			delete data['part_name'];
			var jsonData = Ext.JSON.encode(data);
//			
//			var json = '{"shipid" : "' + shipid + '", "itemid" : "' + itemid + '", "shipstatus" : "' + shipstatus + '"}';
			var requestConfig = {
				clientValidation : true,
				url : 'cassette/updateyhpartvoucherdetailinAction.action',
				params : {
					jsonString : jsonData
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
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
			}
			Ext.Ajax.request(requestConfig);
			
			me.getYhPartVoucherDetailInStore().load();
		},
		
		beforesync: function() {
			var me = this;
			if (pv_flag == '1'){
				return false;
			} else {
				return true;
			}
		},
		
		print: function() {
			var me = this;
			var records = me.getYhPartVoucherIn().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)) {
				Ext.Msg.alert('提示','请选择要打印的入库单！');
				return;
			}
			if (pv_flag != '1'){
				Ext.Msg.alert('提示','入库单未确认，不能打印！');
				return;
			}
			var param = {
				reportid : '080301',
				pv_id : pv_id
			};
			
			var url = 'reportprint/toPrintAction.action';
			var para = '&paramJson=' + Ext.JSON.encode(param);
			window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
		}
})