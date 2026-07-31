Ext.define('XYDYOA.controller.xydy_0802', {
	extend : 'Ext.app.Controller',
	views : ['cassette.CassetteAssembleInfo','cassette.CassetteAssembleDetail','cassette.EditCassetteAssembleInfo',
	         'cassette.EditAsmCasOrderInfo','cassette.ImportExcel','cassette.AddCassetteAsm','cassette.AddAsmInfo','cassette.AddAsmDetail','cassette.CasOrderDet','cassette.YhCassetteAssembleCollectWin','cassette.YhCassetteAssembleCollectDetailWin'],
	stores : ['CassetteAssembleInfo','CassetteAssembleDetail','CasOrderInfo','CassetteOrderDetail','Public','YhCassetteAssembleCollect','YhCassetteAssembleCollectDetail'],
	models : ['CassetteAssembleInfo','CassetteAssembleDetail','Public','CasOrderInfo','CassetteOrderDetail','YhCassetteAssembleCollect','YhCassetteAssembleCollectDetail'],
	requires : [ 'XYDYOA.store.AgencyData' ],
	refs : [{
		ref : "CassetteAssembleInfo",
		selector : "cassetteassembleinfo"
	},{
		ref:"CassetteAssembleDetail",
		selector : "cassetteassembledetail"
	},{
		ref:"EditCassetteAssembleInfo",
		selector : "editcassetteassembleinfo"
	},{
		ref:"EditAsmCasOrderInfo",
		selector : "editasmcasorderinfo"
	},{
		ref:"CasOrderDet",
		selector : "casorderdet"
	},{
		ref:"AddCassetteAsm",
		selector : "addcassetteasm"
	},{
		ref:"AddAsmInfo",
		selector : "addasminfo"
	},{
		ref:"AddAsmDetail",
		selector : "addasmdetail"
	},{
		ref : "ImportExcel",
		selector : "importexcel"
	},{
		ref : "YhCassetteAssembleCollectWin",
		selector : "yhcassetteassemblecollectwin"
	},{
		ref : "YhCassetteAssembleCollectDetailWin",
		selector : "yhcassetteassemblecollectdetailwin"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('cassetteassembleinfo'));
		currModulePage.add(Ext.widget('cassetteassembledetail'));
		me.editView = Ext.widget('editcassetteassembleinfo');
		me.view = Ext.widget('addcassetteasm');
		me.asmView = Ext.widget('addasmdetail');
		me.collectView = Ext.widget('yhcassetteassemblecollectwin');
		me.collectDetailView = Ext.widget('yhcassetteassemblecollectdetailwin');
		me.getCassetteAssembleInfo().on('itemclick',me.loadDetailList,me);
		me.getEditAsmCasOrderInfo().on('itemclick',me.loaddetail,me);
		me.getAddCassetteAsm().down('button[action=save]').on('click',me.addasminfo,me);
		me.getAddAsmDetail().down('button[action=save]').on('click',me.addasmdetail,me);
		//导入样品装配表
		me.importView = Ext.widget('importexcel');
		me.getAddAsmDetail().down('button[action=importexcel]').on('click',me.put,me);
		me.importView.down('filefield[name=excel]').on('change',me.importexcel,me);
		me.getCassetteAssembleInfo().down('button[action=refresh]').on('click',me.refresh,me);
		me.getCassetteAssembleInfo().down('button[action=query]').on('click',me.query,me);
		me.getCassetteAssembleInfo().down('button[action=reset]').on('click',me.reset,me);
		me.getCassetteAssembleInfo().down('button[action=makeasm]').on('click',me.makeasm,me);
		me.getCassetteAssembleInfo().down('button[action=addasm]').on('click',me.addasm,me);
		me.getCassetteAssembleInfo().down('button[action=editasm]').on('click',me.editasm,me);
		me.getCassetteAssembleInfo().down('button[action=disconfirm]').on('click',me.disconfirm,me);		
		//编辑样品装配明细
		me.getCassetteAssembleInfo().down('button[action=editasmdetail]').on('click',me.editasmdetail,me);
		me.getCassetteAssembleDetail().on('itemdblclick',me.editasmdetail,me);
		me.getCassetteAssembleInfo().down('button[action=del]').on('click',me.del,me);
		me.getCassetteAssembleInfo().down('button[action=saveCasId]').on('click',me.saveCasId,me);
		
		me.getCassetteAssembleInfo().down('button[action=confirm]').on('click',me.confirm,me);
		me.getEditCassetteAssembleInfo().down('button[action=query]').on('click',me.query1,me);
		me.getEditCassetteAssembleInfo().down('button[action=close]').on('click',me.closecaswin,me);
		me.getEditCassetteAssembleInfo().down('button[action=reset]').on('click',me.reset1,me);
		me.getEditCassetteAssembleInfo().down('button[action=generate]').on('click',me.generate,me);
		
		me.getCassetteAssembleInfo().down('button[action=print]').on('click',me.print,me);
		me.getCassetteAssembleInfo().down('button[action=collect]').on('click',me.approvecollect,me)
		
		me.getYhCassetteAssembleCollectWin().down('button[action=query]').on('click',me.queryCollect,me);
		me.getYhCassetteAssembleCollectWin().down('button[action=print]').on('click',me.printCollect,me);
		me.getYhCassetteAssembleCollectWin().down('button[action=output]').on('click',me.outPutCollect,me);
		me.getYhCassetteAssembleCollectWin().down('button[action=reset]').on('click',me.resetCollect,me);
		me.getYhCassetteAssembleCollectWin().down('grid').on('itemdblclick',me.collectDetail,me);
		
		me.getCassetteAssembleInfo().down('button[action=export]').on('click',me.exportexcel,me)
		
		this.control({});
		
		var view = me.getCassetteAssembleDetail().view;
		view.on('beforerefresh', function(v) {
			v.scrollTop = v.el.dom.scrollTop;
			v.scrollHeight = v.el.dom.scrollHeight;
		});
		view.on('refresh', function(v) {
			v.el.dom.scrollTop = v.scrollTop + (v.scrollTop == 0 ? 0 : v.el.dom.scrollHeight - v.scrollHeight);
		});
	},
	exportexcel : function(){
		var me = this,record = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要导出的装配单！');
			return;
		}

		var me = this;
		
		if(me.getCassetteAssembleInfoStore().totalCount == 0)
			return;
		
		var asm_id = record[0].get('asm_id');
//		delete conditions['hosp_code_ref'];
		var json = Ext.JSON.encode(asm_id);
		var fileTitle = encodeURI(encodeURI(record[0].get('hosp_name')+'-装配需求表'));
//		var fileTitle = record[0].get('hosp_name');
		var url = "cassette/exportExcelAssembleAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
		
		
		
//		var url="zd/downloadContractAttachmentAction.action";
//		var para="&code="+code+"&id="+id;
//		window.open("../xydyOA/downloadfile.jsp?action="+url+para,"_blank");
	
		
	},
	editasmdetail : function(){
		var me = this; 
//		record = me.getCassetteAssembleDetail().getSelectionModel().getSelection();
		var records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要修改的装配单明细！');
			return;
		}
		if(records[0].data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的装配单不允许修改！');
			return;
		}
		
		me.asmView.down('button[action=importexcel]').setDisabled(true);
		
		me.getAddAsmDetail().down('form').loadRecord(records[0]);
		me.asmView.saveOrUpdate = '1';
//		me.getAddAsmDetail().down('form').getForm().reset();	
		me.asmView.show();
	},
	//导入药盒订单
	put: function(button){
			var me = this;
			me.importView.show();
		},
	//确定导入
	importexcel : function(button){
			var me = this,win = button.up('window'), 
			form = win.down('form');
			var data = form.getValues();
			record = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected();
			var asmId = record.get('asm_id');
			var jsonData = Ext.JSON.encode(data);
			form.getForm().submit({
				clientValidation : true,
				url : 'cassette/saveAsmExcelAction.action',
				params : {
					jsonString : jsonData,
					id : asmId,
					},
				method : 'POST',
				waitMsg : '数 据 载 入 中.......',
				successProperty : 'success',
				success : function(form, action) {
					var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//					var reqId = Ext.JSON.decode(action.response.responseText).reqId;
					
//					me.casetteorderdetailview.down('hiddenfield[name=req_id]').setValue(reqId);
					me.getCassetteAssembleDetailStore().on('beforeload', function (store, options) {
				        var new_params = {asmId: asmId};
				        Ext.apply(store.proxy.extraParams, new_params);
				    });
					
					Ext.Msg.alert('提示', '导入成功');
					me.getImportExcel().close();
					me.getCassetteAssembleDetailStore().load();	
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
	//刷新
	refresh : function(button) {
		var me = this;
		me.getCassetteAssembleInfo().down('form').getForm().reset();
		var submitValue = me.getCassetteAssembleInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCassetteAssembleInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCassetteAssembleInfoStore().load();
		me.getCassetteAssembleDetailStore().removeAll();
	},
	//根据医院筛选医院订单
	loadData :　function(){
		var me=this;
		var hospid = me.getCassetteAssembleInfo().down('selector[name=hosp_name]').hiddenEl.getValue();
		var agencystore=me.getYhCasOrderNoDataStore();
		agencystore.clearFilter();
		agencystore.filter('d_code', hospid);
		me.getCassetteAssembleInfo().down('selector[name=order_no]').store = agencystore;
	},
	//单击详情获得装配单明细
	loadDetailList : function(grid, record) {
		var me = this;
		var id = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected().data['asm_id'];
		var no = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected().data['asm_id'];
		
		var stored = me.getCassetteAssembleDetailStore();
		stored.on('beforeload', function(storea, options) {
			var new_params = {
				id : id
			};
			Ext.apply(stored.proxy.extraParams, new_params);
		});
		stored.load();
	},
	//查询
	query : function(button){
		var me=this;
		var submitValue = me.getCassetteAssembleInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCassetteAssembleInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCassetteAssembleInfoStore().load();
		me.getCassetteAssembleDetailStore().removeAll();
	},
	//重置查询数据
	reset : function(button) {
		var me = this;
		me.getCassetteAssembleInfo().down('form').getForm().reset();
	},
	reset1 : function(button) {
		var me = this;
		me.getEditCassetteAssembleInfo().down('form').getForm().reset();
//		me.getCassetteOrderDetailStore().removeAll();
	},
	
	load : function(grid, record) {
		var me = this;
		
		if(record.data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已确认的装配单不能被更改！');
			return;
		}
		
		me.editdetailwin.down('form').loadRecord(record);
		
		me.editdetailwin.show();
	},
	//显示订单详情
   loaddetail : function(grid,record){
		var me = this;
		var id = me.getEditAsmCasOrderInfo().getSelectionModel().getLastSelected().data['req_id'];
//		var no = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected().data['asm_id'];
		
		var stored = me.getCassetteOrderDetailStore();
		stored.on('beforeload', function(storea, options) {
			var new_params = {
				id : id
			};
			Ext.apply(stored.proxy.extraParams, new_params);
		});
		stored.load();
	},
	//生成装配单
	makeasm : function(button){
		var me = this;		
		me.query1();
		me.editView.show();
	},
	addasm : function(button){
		var me = this;
		me.getAddCassetteAsm().down('form').getForm().reset();
//		me.getAddAsmDetail().down('form').getForm().reset();
		me.view.show();
	},
	editasm: function(button){
		var me = this, 
		record = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要修改的装配单！');
			return;
		}
		if(record[0].data.confirm_flag == '1') {
			Ext.Msg.alert('提示','已确认的装配单不允许修改！');
			return;
		}
		if(record[0].data.asm_type == '0') {
			Ext.Msg.alert('提示','订单生成的装配单不允许修改！');
			return;
		}
		me.asmView.down('button[action=importexcel]').setDisabled(false);
		me.getAddAsmDetail().down('form').getForm().reset();	
		me.asmView.saveOrUpdate = '2';
		me.asmView.show();
	},
	//查询
	query1 : function(button){
		var me=this;
		var submitValue = me.getEditCassetteAssembleInfo().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getCasOrderInfoStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getCasOrderInfoStore().load();
		me.getCassetteOrderDetailStore().removeAll();
	},
	closecaswin : function(button) {
		var me = this;
		me.getEditCassetteAssembleInfo().close();
	},
	//选择订单生成装配单
	generate : function(button){
		var me = this, 
		records = me.getEditAsmCasOrderInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择对应的订单');
			return;
		}
		var ids = '';
		for(var i = 0; i < records.length; i = i + 1)
		{
			var data = records[i].data;
			delete data['hosp_name'];
			delete data['code'];
			delete data['order_emp_name'];
			delete data['prj_name'];
			delete data['from_name'];
			delete data['qty'];
			var jsonData = Ext.JSON.encode(data);
			var id = Ext.util.Cookies.get('empSn');
			var order_no = records[0].data.order_no;
			var asminfostore = me.getCassetteAssembleInfoStore();
			asminfostore.filter([
			      		          {property:'order_no', value : order_no},
			      		          {property:'confirm_flag', value : '0'}
			      		      ]);
			var requestConfig ={
					url : 'cassette/saveCassetteAssembleAction.action',
					params: {
					jsonData : jsonData,
					id:id
					},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						Ext.Msg.alert('提示','生成装配单成功');
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getCassetteAssembleInfoStore().load();
						me.getCasOrderInfoStore().load();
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
			
			if (asminfostore.getCount()>0){
				Ext.Msg.show({
				    title:'提示',
				    msg: '订单编号为"'+order_no+'"的订单有已经生成的未确认的装配单，是否继续？',
				    buttons: Ext.Msg.YESNO,
				    icon: Ext.Msg.QUESTION,
				    fn: function(btn) {
						if (btn === 'yes') {
							Ext.Ajax.request(requestConfig);
						} 
						if(btn == no){
//							alert("11111");
							return;
						}
				     
				    }
				});
			}else{
				Ext.Ajax.request(requestConfig);
			}	
			asminfostore.clearFilter();
		}		
	},
	addasminfo : function(button){
		var me=this;
		var submitValue1 = me.getAddCassetteAsm().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue1);	
//		var submitValue2 = me.getAddAsmDetail().down('form').getValues();
//		var jsonData1 = Ext.JSON.encode(submitValue2);	
		var id = Ext.util.Cookies.get('empSn');
		Ext.Ajax.request( {
			url : 'cassette/saveCasAsmAction.action',
			params: {
			jsonData : jsonData,
//			jsonData1 : jsonData1,
			id:id
			},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				Ext.Msg.alert('提示','保存装配单成功');
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.getCassetteAssembleInfoStore().load();
				me.getAddCassetteAsm().close();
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
	addasmdetail : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var record= me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		var id=record[0].get('asm_id');
		delete data['vane_code'];
		delete data['asm_id'];
		data['asm_id']=id;
		var order_no = record[0].get('order_no');
//		var submitValue = me.getAddAsmDetail().down('form').getValues();
		var jsonData = Ext.JSON.encode(data);	
		Ext.Ajax.request( {
//			url : 'cassette/saveAsmDetailAction.action',
			url : (win.saveOrUpdate=='1')?'cassette/updateAsmDetailAction.action':'cassette/saveAsmDetailAction.action',
			params: {
			jsonData : jsonData,
			id:id,
			code : order_no
			},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				Ext.Msg.alert('提示','保存装配明细成功');
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.getCassetteAssembleDetailStore().load();
				if(win.saveOrUpdate=='1'){
					me.getAddAsmDetail().close();
				}
				me.getAddAsmDetail().down('form').getForm().reset();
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
	del : function(button){
		var me = this, records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if(records[0].data['confirm_flag'] == '1') {
			Ext.Msg.alert('提示','已确认的装配单不能被删除！');
			return;
		}
		var data = records[0].data;
		delete data['hosp_name'];
		var jsonData = Ext.JSON.encode(data);
		
		if (Ext.Msg.confirm('提示', '确定你选择的【'+records[0].raw[7]+'(装配单编号：'+records[0].get('asm_no')+'】数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
			clientValidation : true,
			url : 'cassette/delCasAsmInfo.action',
			params : {jsonString : jsonData},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//					getDictYhDruginfoStore().load();
					me.getCassetteAssembleInfoStore().remove(records);
					me.getCassetteAssembleDetailStore().removeAll();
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
	//生成蓝色药盒id
	//saveCasIdAction
	saveCasId : function(button){

		var me = this, records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要生成药盒id的装配单！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定生成药盒ID吗？',
				function
				(btn) {
					if (btn == 'yes') {
						for(var i = 0; i < records.length; i = i + 1)
						{
							if(records[i].data['confirm_flag'] == '1') {
								Ext.Msg.alert('提示','已确认的装配单不能重复生成药盒id！');
								return;
							}
//							var data = records[0].data;
							var id=records[i].get("asm_id");
							var jsonData = Ext.JSON.encode(id);
							var st= me.getCassetteAssembleDetailStore();
							var itemids=st.collect('item_id',true,true);//获取一列的数据（去除重复的)
							var requestConfig = {
									clientValidation : true,
									url : 'cassette/saveCasIdAction.action',
									params : {id : jsonData,itemids : itemids},
									method : 'POST',
									callback : function(options, success, response) {
										if (success == true) {
											var sign = "<span style='color:green;font-weight:bold;'>生成药盒id成功</span>";
											sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					//						getDictYhDruginfoStore().load();
											
											me.getCassetteAssembleDetailStore().load();
										}
										if (success == false) {
											var msg = ['生成失败！'];
											alert(msg.join(''));
										}
									}
								}
							Ext.Ajax.request(requestConfig);	
							sleep(1000);
//							if (Ext.Msg.confirm('提示', '确定你选择的【'+records[0].raw[7]+'(装配单编号：'+records[0].get('asm_no')+'】的装配单要生成药盒ID吗？', function(btn) { if (btn == 'yes') {
				//
//							}}));
						}
					}
				})) {}
	},
	disconfirm : function(button){
		var me = this;
		var record = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要取消审核的装配单！');
				return;
		};
			if (Ext.Msg.confirm('提示', '确定【'+record.get('hosp_name')+'】的装配单要取消审核吗   ？',
					function
					(btn) {
						if (btn == 'yes') {
							Ext.Ajax.request( {
								url : 'cassette/disConfirmAction.action',
								params: {
								req_id:record.get('asm_id'),
								emp_id:Ext.util.Cookies.get('empSn')
									},
								callback : function(option, success, response) {
									var flag = Ext.decode(response.responseText).result[0][0][0];
									var flag_content = Ext.decode(response.responseText).result[0][1];
									if (success) {
											
											Ext.Msg.alert('提示', flag_content);
										
											me.getCassetteAssembleInfoStore().load();
									}
								}
							});
						}
					})) {}
	
	},
	confirm: function(button) {
		var me = this;
//		var record = me.getCassetteAssembleInfo().getSelectionModel().getLastSelected();
		records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
			if(Ext.isEmpty(records)){
				Ext.Msg.alert('提示','请选择要确认的装配单！');
				return;
			};
//			if(record.data.confirm_flag == '1') {
//				Ext.Msg.alert('提示','此装配单已经确认了！');
//				return;
//			}
//			if (Ext.Msg.confirm('提示', '确定医院是【'+record.get('hosp_name')+'】，装配单号是【'+record.get('asm_no')+'】装配单要确认吗   ？',
			if (Ext.Msg.confirm('提示', '确定要审核装配单吗   ？',
					function
					(btn) {
						if (btn == 'yes') {
							for(var i = 0; i < records.length; i = i + 1)
							{
								if(records[i].data.confirm_flag == '1') {
									Ext.Msg.alert('提示','此装配单已经确认了！');
									return;
								}
								Ext.Ajax.request( {
									url : 'cassette/confirmAssembleAction.action',
									params: {
									req_id:records[i].get('asm_id'),
									emp_id:Ext.util.Cookies.get('empSn')
										},
										callback : function(option, success, response) {

											var flag = Ext.decode(response.responseText).result[0][0];
											var flag_content = Ext.decode(response.responseText).result[0][1];
											if (success) {
												
													Ext.Msg.alert('提示', flag_content);
												
												me.getCassetteAssembleInfoStore().load();
//												me.getCassetteAssembleDetailStore().removeAll();
											}
										}	
								});
							}
						}
					}));
	},
	//打印装配单
	print : function(button) {
		var me = this;
		var records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要打印的装配单！');
			return;
		}
		
		var param = {
			reportid : '080203',
			asm_id : records[0].data['asm_id']
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	//打印标签
	printel : function(button){
		var me = this;
		var records = me.getCassetteAssembleInfo().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要打印标签的装配单！');
			return;
		}
		
		var param = {
			reportid : '080202',
			asmId : records[0].data['asm_id']
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	
	},
	//已审批汇总
	approvecollect:function(){
		var me = this;
		me.getYhCassetteAssembleCollectStore().load();		
		me.collectView.show();
	},
	queryCollect:function(button){
		var me = this;
		var begin_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=begin_date]').getRawValue();
		var end_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=end_date]').getRawValue();
		me.getYhCassetteAssembleCollectStore().on('beforeload',function(store,options){
				var cass_list = {"begin_date":begin_date,
										  "end_date":end_date
						};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
			 me.getYhCassetteAssembleCollectStore().loadPage(1);
	},
	printCollect: function() {
		var me = this;
		var year = new Date().getFullYear()+'';
		var param = {
			reportid : '080204',
			year : year
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	outPutCollect:function(){
		var me = this;		
		var fileTitle = encodeURI(encodeURI('药盒装配汇总'));
		var begin_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=begin_date]').getRawValue();
		var end_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=end_date]').getRawValue();
		var cass_list = {"begin_date":begin_date,
				  				  "end_date":end_date
		};
		var json = Ext.JSON.encode(cass_list);
		
		var url = "cassette/exportExcelCasAsmCollectDetailAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");	
	},
	collectDetail:function(){
		var me = this;
//		var year = me.getYhCassetteAssembleCollectWin().down('datefield[name=query_year]').rawValue.toString().substr(0,4);
//		if(year==''){
//			year = new Date().getFullYear()+'';
//		}
		var begin_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=begin_date]').getRawValue();
		var end_date = me.getYhCassetteAssembleCollectWin().down('datefield[name=end_date]').getRawValue();
		var record = me.getYhCassetteAssembleCollectWin().down('grid').getSelectionModel().getSelection();
		var hospCode = record[0].get('hosp_code');
		var agencyName = record[0].get('agency_name');
//		me.getYhCassetteAssembleCollectDetailWin().down('displayfield[name=year]').setValue(year);
//		me.getYhCassetteAssembleCollectDetailWin().down('displayfield[name=month]').setValue(month);
		me.getYhCassetteAssembleCollectDetailWin().down('displayfield[name=agency_name]').setValue(agencyName);
		me.getYhCassetteAssembleCollectDetailStore().on('beforeload',function(store,options){
				var cass_list = {"begin_date":begin_date,
										  "end_date":end_date,
										  "hosp_code":hospCode
						};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
	   me.getYhCassetteAssembleCollectDetailStore().loadPage(1);
	   me.collectDetailView.show();
	},
	resetCollect:function(){
		var me = this;
		me.getYhCassetteAssembleCollectWin().down('datefield[name=query_year]').reset();
	}
});
function sleep(delay) {
    var start = (new Date()).getTime();
    while ((new Date()).getTime() - start < delay) {
        continue;
    }
}