Ext.define('XYDYOA.controller.xydy_0504',{
	extend: 'Ext.app.Controller',
	views: ['dict.DictAgencyList','dict.EditDictAgency','dict.EditAgencyInfo','dict.DictAgencyQulificationList',
	        'dict.EditAnencyContacts','dict.EditDictAgencyQulification','dict.EditDictAgencyAddress','dict.DictAgencyAddressList',
	        'dict.DictImageWindow','dict.ContactsQulification','dict.DictCustomerContactsList'],
	stores: ['DictAgency','DictCProvince','ContactsFilterData', 'DictCCity','Public','DictAgencyQulification','DictContactAgency','DictAgencyAddress'],
	models: ['DictAgency', 'DictCCity','DictContacts','Public','DictAgencyQulification','DictAgencyAddress'],
	requires: [
               'XYDYOA.store.EmployeeData'
           ],
	refs: [{
		ref: "dictAgencyList",
		selector: "dictagencylist"
	},{
		ref: "dictAgencyQulificationList",
		selector: "dictagencyqulificationlist"
	},{
		ref : "dictAgencyAddressList",
		selector : "dictagencyaddresslist"
	},{
		ref : "dictImageWindow",
		selector : "dictimagewindow"
	},{
		ref : "contactsQulification",
		selector : "contactsqulification"
	},{
		ref : "dictCustomerContactsList",
		selector : "dictcustomercontactslist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictagencylist'));
//		currModulePage.add(Ext.widget('dictagencyqulificationlist'));
		currModulePage.add(Ext.widget('dictimagewindow'));
		currModulePage.add(Ext.widget('contactsqulification'));
		me.view = Ext.widget('editdictagency');
		me.getDictAgencyList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictAgencyList().down('button[action=reset]').on('click',me.reset,me);
		me.getDictAgencyList().down('button[action=addAgency]').on('click',me.add,me);
		me.getDictAgencyList().down('button[action=updateAgency]').on('click',me.update,me);
		me.getDictAgencyList().down('button[action=delAgency]').on('click',me.del,me);
		me.getDictAgencyList().down('button[action=addQulification]').on('click',me.addQulification,me);		
		me.getDictAgencyList().on('itemdblclick',me.loadDictHospForm,me);
		me.getDictAgencyList().down('button[action=addUser]').on('click',me.addContactDict,me);
		me.getDictCustomerContactsList().on('itemdblclick',me.loadContectForm,me); 
		me.getDictAgencyList().on('itemclick',me.loadContact,me);	
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('button[action=previous]').on('click',me.scroll,me);
		me.view.down('button[action=next]').on('click',me.scroll,me);
		me.view.down('combo[name=agency_province]').on('change',me.changeProvince,me);
		me.view.down('textfield[name=agency_name]').on('blur',me.createPYCode,me);
		me.view.down('textfield[name=agency_name]').on('blur',me.checkAgencyName,me);
		me.getDictAgencyList().on('cellclick',me.modifyAgentInfo,me);
		
		me.getDictCustomerContactsList().down('button[action=addContactDict]').on('click',me.addContactDict,me);
		//增加联系人弹框
		me.contactsView = Ext.widget('editanencycontacts');
		//保存
		me.contactsView.down('button[action=saveContactDict]').on('click',me.saveContactDict,me);
		me.getDictAgencyList().down('combo[name=agency_province]').on('change',me.changeProvince,me);
		//刷新
		me.getDictCustomerContactsList().down('button[action=refresh]').on('click',me.refreshcontacts,me);
		//删除联系人
		me.getDictCustomerContactsList().down('button[action=del]').on('click',me.delDictContacts,me);
		//修改联系人
		me.getDictCustomerContactsList().down('button[action=update]').on('click',me.updateDictContacts,me);
		me.agencyinfoView = Ext.widget('editagencyinfo');
		me.agencyinfoView.down('button[action=save]').on('click',me.saveAgencyInfo,me);
		
		me.getDictAgencyQulificationList().on('itemdblclick',me.showQulification,me);
		me.getDictAgencyQulificationList().on('cellclick',me.delQulification,me);
		me.getDictAgencyQulificationList().down('button[action=addQulification]').on('click',me.addQulification,me);
		
		me.qulificationView = Ext.widget('editdictagencyqulification');
		me.qulificationView.down('button[action=save]').on('click',me.saveQulification,me);
		
		
		//修改地址信息
		me.getDictAgencyAddressList().on('itemdblclick',me.loadAddressForm,me); 
		me.getDictAgencyAddressList().on('cellclick',me.delAddress,me);
		me.getDictAgencyAddressList().down('button[action=addAddress]').on('click',me.addAddress,me);
		
		me.addressView = Ext.widget('editdictagencyaddress');
		me.addressView.down('button[action=save]').on('click',me.saveAddress,me);
		
		
		me.imgwin = Ext.widget('dictimagewindow');
		me.imgwin.on('close',me.imgwinClosing,me);
		this.control({});
		
		var store=me.getDictAgencyStore();
		store.on('beforeload', function(store, options) {
			var empcode = Ext.util.Cookies.get('empSn');
			var submitValue = me.getDictAgencyList().down('form').getValues();
			var jsonData = Ext.JSON.encode(submitValue);
			var new_params = {
					codes : empcode,
					jsonString: jsonData
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
	},
	//重置查询表单数据
	reset:function(button){
		var me=this;
//		me.getDictAgencyList().down('selector[name=agency_name1]').setValue('');
//		me.getDictAgencyList().down('selector[name=agency_name1]').hiddenEl.setValue('');
//		me.getDictAgencyList().down('combo[name=agency_province]').setValue('');
//		me.getDictAgencyList().down('combo[name=agency_city]').setValue('');
//		me.getDictAgencyList().down('textfield[name=py_code]').setValue('');
		
		me.getDictAgencyList().down('form').form.reset();
		me.getDictAgencyStore().load();
	},
	//刷新
	refresh: function(button) {
		var me = this;
//		var submitValue = me.getDictAgencyList().down('form').getValues();
//		var jsonData = Ext.JSON.encode(submitValue);
//		me.getDictAgencyStore().on('beforeload', function (store, options) {
//	        var new_params = {jsonString: jsonData};
//	        Ext.apply(store.proxy.extraParams, new_params);
//	    });
		
		me.getDictAgencyStore().load();
//			callback: function(records, operation, success){
//				if(!Ext.isEmpty(records)){
//					me.getDictAgencyStore().load({params: { roleId: records[0].get('agency_code') } });
//				}
//			}				
//		});
		//清空页面缓存
		me.getDictContactAgencyStore().removeAll();
		me.getDictAgencyQulificationStore().removeAll() ;
	},
	//添加
	add: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加机构信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	//修改
	update: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改机构信息</span>');
		record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要修改的数据！');
					return;
				}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	//双击打开
	loadDictHospForm: function(grid,record) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改医疗机构信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	//保存
	save: function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		
		if(form.form.findField('nameMsg').value != '')
			return;
		
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateAgencyAction.action':'zd/saveAgencyAction.action',
			params : {
				jsonString : jsonData,
				codes : Ext.util.Cookies.get('empSn')
			},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictAgencyStore().load();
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
	//删除
	del: function(button) {		
		var me = this,records = me.getDictAgencyList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		delete data['emp_code_ref'];
		delete data['agency_city_ref'];
		delete data['agency_province_ref'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的医疗机构(ID:'+records[0].get('agency_code')+')(名称：'+records[0].get('agency_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delAgencyAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictAgencyStore().load();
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

	//省市级联
	changeProvince : function(combo, nv,ov, eOpts) {
		if (nv != ov) {
			var cityCombo = combo.up('form').getForm().findField('agency_city');
			cityCombo.clearValue();

			var cityStore = cityCombo.getStore();
			var proviceCode =combo.getValue();
			cityStore.on('load',function(store, operation, eOpts){
				store.filterBy(function(record) {
					return record.get('province_code') == proviceCode;
				});
			});
			cityStore.load();
		}
	},
	//单击打开联系人 	资质		record   
	loadContact: function(grid, record){
		var me = this;
		//打开联系人
		var agency_code = record.get('agency_code');
		me.getDictContactAgencyStore().on('beforeload', function (store, options) {
	        var new_params = { agencycode: agency_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictContactAgencyStore().load();
		//打开资质
		me.getDictAgencyQulificationStore().on('beforeload', function (store, options) {
	        var new_params = { agency_code: agency_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictAgencyQulificationStore().load();
		
		//打开地址
		me.getDictAgencyAddressStore().on('beforeload', function (store, options) {
	        var new_params = { agency_code: agency_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictAgencyAddressStore().load();
	},
	//刷新联系人页面
	refreshcontacts : function(button){
		var me = this;
		record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		var agency_code = record.get('agency_code');
		me.getDictContactAgencyStore().on('beforeload', function (store, options) {
	        var new_params = { agency_code: agency_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictContactAgencyStore().load();
	},
	//添加联系人
	addContactDict : function(button) {
		var me = this,record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		me.contactsView.saveOrUpdate = '0';
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择机构，再添加联系人！');
			return;
		}
		me.contactsView.down('form').form.reset();
		var agentCode = record.get('agency_name');
		me.contactsView.down('form').getForm().findField('agencyref').setValue(agentCode);
		me.contactsView.down('form').getForm().findField('agencyidref').setValue(record.get('agency_code'));
		me.contactsView.down('selector[name=agencyref]').setReadOnly(true);
		me.contactsView.show();
	},
	//保存联系人
	saveContactDict: function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var agencyid=data['agencyidref'];
		
		delete data['agencyidref'];
		delete data['agencyref'];
		
		var jsonData = Ext.JSON.encode(data);
		console.log(jsonData);
		
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateContactsAction.action':'zd/saveContactsAction.action',
			params : {jsonString : jsonData,code:agencyid},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictContactAgencyStore().load();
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
	//修改联系人
	updateDictContacts : function(button) {
		
		var me = this;
		var records = me.getDictCustomerContactsList().getSelectionModel().getSelection();
		
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.contactsView.saveOrUpdate = '1';
		me.contactsView.down('form').loadRecord(records[0]);
		var record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		var agentCode = record.get('agency_name');
		me.contactsView.down('form').getForm().findField('agencyref').setValue(agentCode);
		me.contactsView.down('form').getForm().findField('agencyidref').setValue(record.get('agency_code'));
		me.contactsView.down('selector[name=agencyref]').setReadOnly(true);
		me.contactsView.show();
	},
	//双击打开联系人
	loadContectForm: function(grid,record) {
		var me = this;
		me.contactsView.setTitle('<span class="commoncss">修改联系人信息</span>');
		me.contactsView.saveOrUpdate = '1';
		me.contactsView.down('form').loadRecord(record);
		var records = me.getDictAgencyList().getSelectionModel().getLastSelected();
		var agentCode = records.get('agency_name');
		me.contactsView.down('form').getForm().findField('agencyref').setValue(agentCode);
		me.contactsView.down('form').getForm().findField('agencyidref').setValue(records.get('agency_code'));
		me.contactsView.down('selector[name=agencyref]').setReadOnly(true);
		
		me.contactsView.show();
	},
	//删除联系人
	delDictContacts : function(button) {
		
		var me = this,records = me.getDictCustomerContactsList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			var agencyid=data['agencyidref'];
			
			delete data['agencyref'];
			delete data['agencyidref'];
			delete data['id'];
			
			var jsonData = Ext.JSON.encode(data);
//			console.log(jsonData);
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delContactsAction.action',
				params : {jsonString : jsonData,code:agencyid},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictContactAgencyStore().load();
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
	//保存简介
	saveAgencyInfo: function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'zd/updateAgencyInfoAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.loadContact(me.getDictAgencyContactList(),me.getDictAgencyList().getSelectionModel().getLastSelected());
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
	//简介
	modifyAgentInfo: function(table, td, cellIndex, record, tr, rowIndex, e){
		var me = this,record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('请选择要删除的数据！');
			return;
		}
		if(me.getDictAgencyList().columns[cellIndex].getItemId() == 'agencyinfo'){
			var requestConfig = {
				url : 'zd/getAgencyInfoAction.action',
				params : {
					agencycode : record.get('agency_code')
				},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
							me.agencyinfoView.down('form').getForm().findField('agency_code').setValue(record.get('agency_code'));
							me.agencyinfoView.down('form').getForm().findField('agency_info').setValue(response.responseText.trim());
							me.agencyinfoView.show();
							me.agencyinfoView.maximize();
						}
						else{
							Ext.Msg.alert('提示','没有备注信息！');
						}
					if (success == false) {
						Ext.Msg.alert('提示','备注信息出错！');
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}				
	},
	//添加资质信息
	addQulification: function(btuuon) {
		var me = this,record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		me.view.saveOrUpdate = '0';
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择机构，再添加联系人！');
			return;
		}
		var agentCode = record.get('agency_code');
		me.qulificationView.down('form').getForm().findField('agency_code').setValue(agentCode);
		me.qulificationView.show();
	},
	//保存资质信息
	saveQulification: function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
//		form.form.findField('file_name').setValue(form.form.findField('img').getValue());
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'zd/saveAgencyQulificationAction.action',
			params : {
				jsonString : jsonData
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictAgencyQulificationStore().load();
//				me.loadContact(me.getDictAgencyQulificationList(),me.getDictAgencyList().getSelectionModel().getLastSelected());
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

	//删除资质信息
	delQulification: function(table, td, cellIndex, record, tr, rowIndex, e){
		var me = this,record = me.getDictAgencyQulificationList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择要删除的数据！');
			return;
		}
		if(me.getDictAgencyQulificationList().columns[cellIndex].getId() == 'operation45'){
			if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
				var data = record[0].data;
				var jsonData = Ext.JSON.encode(data);
				td.children[0].innerHTML = '<a style="color:blue;font-weight:bolder;cursor:pointer">正在删除...</a>';
				Ext.Ajax.request({
					url: 'zd/delAgencyQulificationAction.action',
					params : {jsonString : jsonData},
					callback: function(option, success, response){
						if(success == true){
							td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">删除成功</a>';
							me.loadContact(me.getDictAgencyQulificationList(),me.getDictAgencyList().getSelectionModel().getLastSelected());
						}else{
							td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">删除失败</a>';
						}
					}
				});
			}}));
		}
		if(me.getDictAgencyQulificationList().columns[cellIndex].getId() == 'operation44'){
			me.qulificationView.saveOrUpdate = '0';
			me.qulificationView.down('form').loadRecord(record);
			me.qulificationView.show();
		}
	},
	//加载图像
	showQulification: function(grid, record){
		var me = this;
		var agency_code = record.get('agency_code');
		var qulification_id = record.get('qulification_id');
		var requestConfig = {
			url : 'zd/downAgencyQulificationImgAction.action',
			params : {
				agency_code : agency_code,
				qulification_id : qulification_id
			},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					if(response.responseText.trim()!="")
					{
						var res=Ext.JSON.decode(response.responseText.trim());
						me.imgwin.down('image').setSrc(res.url);
						me.imgwin.show();
					}
					else
						Ext.Msg.alert('提示','没有保存图片！');
				}
				if (success == false) {
					Ext.Msg.alert('提示','图片查询出错！');
				}
			}
		}
		Ext.Ajax.request(requestConfig);
	},
	//添加资质地址信息
	addAddress: function(btuuon) {
		var me = this,record = me.getDictAgencyList().getSelectionModel().getLastSelected();
		me.addressView.saveOrUpdate = '0';
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择机构，再添加地址！');
			return;
		}
		var agentCode = record.get('agency_code');
		me.addressView.down('form').getForm().findField('agency_code').setValue(agentCode);
		me.addressView.show();
	},
	//保存资质地址信息
	saveAddress: function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateAgencyAddress.action':'zd/saveAgencyAddress.action',
			params : {
				jsonString : jsonData
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictAgencyAddressStore().load();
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
	//双击打开地址
	loadAddressForm: function(grid,record) {
		var me = this;
		me.addressView.saveOrUpdate = '1';
		me.addressView.down('form').loadRecord(record);
		me.addressView.show();
	},
	//删除地址信息
	delAddress: function(table, td, cellIndex, record, tr, rowIndex, e){
		var me = this,record = me.getDictAgencyAddressList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择要删除的数据！');
			return;
		}
		if(me.getDictAgencyAddressList().columns[cellIndex].getId() == 'operation46'){
			if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
				var data = record[0].data;
				var jsonData = Ext.JSON.encode(data);
				td.children[0].innerHTML = '<a style="color:blue;font-weight:bolder;cursor:pointer">正在删除...</a>';
				Ext.Ajax.request({
					url: 'zd/delAgencyAddress.action',
					params : {jsonString : jsonData},
					callback: function(option, success, response){
						if(success == true){
							td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">删除成功</a>';
							me.loadContact(me.getDictAgencyAddressList(),me.getDictAgencyList().getSelectionModel().getLastSelected());
						}else{
							td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">删除失败</a>';
						}
					}
				});
			}}));
		}
	},
	//关闭图像
	imgwinClosing: function(button) {
		var me = this;
		var image = me.imgwin.down('image');
		var requestConfig = {
			url : 'zd/deleteTempImgAction.action',
			params : {
				codes : image.src
			},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {}
				if (success == false) {}
			}
		}
		Ext.Ajax.request(requestConfig);
	},
	//windown上下查看详细信息
	scroll : function(button){
		var me = this;
		
		//获取选中行id
		var currentShowId = me.view.down('form').form.findField('agency_code').getValue();
		
		//遍历列表所有id，确定下一个id
		var store = me.getDictAgencyStore();
		var rowcount = store.getCount();
		var i = 0;
		var nextShowId = -1;
		var lastTempId = -1;
		store.each(function (record) {
			i = i + 1;
			var tempId = record.data.agency_code;
			
			if(tempId==currentShowId)
			{
				if(button.para=='-1')
					nextShowId = lastTempId;
				if(button.para=='+1')
					i = rowcount - 1;
			}
			
			lastTempId = tempId;
			
			if(i == rowcount && button.para=='+1')
				nextShowId = lastTempId;
		});
		
		//显示记录内容
		if(nextShowId!=-1)
		{
			var index = store.findExact('agency_code', nextShowId);
			if (index != -1) {
				var record = store.getAt(index);
				me.view.down('form').loadRecord(record);
			}
			else
				me.view.down('form').form.reset();
		}
	
		
	},
	createPYCode:function(){
		var me = this;
		var namestr=me.view.down('textfield[name=agency_name]').getValue();
		var PY = XYDYOA.tinyCfg.PYCode;
		var len=namestr.length;
		var codestr='';
		for(var i=0;i<len;i=i+1)
		{
			var tempnamestr=namestr.substr(i,1);
			var tempcodestr='';
			for(var t in PY)
			{
				if(PY[t].indexOf(tempnamestr)!=-1)
				{
					tempcodestr=t.substr(0,1).toUpperCase();
					break;
				}
			}
			codestr+=tempcodestr;
		}
		me.view.down('textfield[name=py_code]').setValue(codestr);
	},
	// 检查用户名是否被占用
	checkAgencyName : function() {
		var me = this;
		var nameboxval = me.view.down('textfield[name=agency_name]').getValue();
		
		if(me.view.saveOrUpdate=='0' && nameboxval != '')
		{
			var form = me.view.down('form').form;
			Ext.Ajax.request( {
				url : 'zd/checkAgencyNameAction.action',
				params : {
					codes : nameboxval
				},
				callback : function(option, success, response) {
					if (success) {
						if (Ext.decode(response.responseText).available) {
							form.findField('nameMsg').setValue('');
						} else {
							form.findField('nameMsg').setValue('已存在此客户<br/>原因：您不可见或已被弃用');
						}
					}
				}
			});
		}
	}
});