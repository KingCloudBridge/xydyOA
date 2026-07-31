/**
 * 合同信息字典controller
 * @author Pumbaa
 * 2015-5-18 14:09:48
 */
Ext.define('XYDYOA.controller.xydy_0505', {
	extend : 'Ext.app.Controller',
	views : ['dict.DictContractList','dict.EditDictContract','dict.DictContractAttachmentList','dict.EditDictContractAttachment','dict.DictImageWindow'],
	stores : ['DictContract','DictContractType','DictContractAttachment'],
	models : ['DictContract','Public','DictContractAttachment'],
	requires: [
	           'XYDYOA.store.DictCLeaveType'
	],
	refs : [{
		ref : "dictContractList",
		selector : "dictcontractlist"
	},{
		ref : "editDictContract",
		selector : "editdictcontract"
	},{
		ref : "dictContractAttachmentList",
		selector : "dictcontractattachmentlist"
	},{
		ref : "editDictContractAttachment",
		selector : "editdictcontractattachment"
	},{
		ref : "dictImageWindow",
		selector : "dictimagewindow"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('dictcontractlist'));
		currModulePage.add(Ext.widget('dictcontractattachmentlist'));
		me.view = Ext.widget('editdictcontract');
		me.viewa = Ext.widget('editdictcontractattachment');
		me.imgwin = Ext.widget('dictimagewindow');
		
		me.getDictContractList().on('itemclick',me.loadDictContractAttachmentList,me);
		me.getDictContractList().on('itemdblclick',me.loadDictContractForm,me);
		me.getDictContractList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictContractList().down('button[action=addContract]').on('click',me.addDictContract,me);
		me.getDictContractList().down('button[action=updateContract]').on('click',me.updateDictContract,me);
		me.getDictContractList().down('button[action=delContract]').on('click',me.delDictContract,me);
		me.view.down('button[action=save]').on('click',me.saveDictContract,me);
		
		me.getDictContractAttachmentList().on('itemdblclick',me.showAttachment,me);
		me.getDictContractAttachmentList().down('button[action=refreshAttachment]').on('click',me.refreshAttachment,me);
		me.getDictContractAttachmentList().down('button[action=addContractAttachment]').on('click',me.addContractAttachment,me);
		me.getDictContractAttachmentList().down('button[action=delContractAttachment]').on('click',me.delContractAttachment,me);
		me.viewa.down('button[action=save]').on('click',me.saveDictContractAttachment,me);
		
		me.imgwin.on('close',me.imgwinClosing,me);
		this.control({});
	},
	refresh : function(button) {
		var me = this;
		this.getDictContractAttachmentStore().removeAll();
		me.getDictContractStore().currentPage=1;
		me.getDictContractStore().load();
	},
	loadDictContractAttachmentList : function(grid, record) {
		var contractcode=this.getDictContractList().getSelectionModel().getLastSelected().data['contract_code'];
		var store=this.getDictContractAttachmentStore();
		store.on('beforeload', function(store, options) {
			var new_params = {
				codes : contractcode
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
		
		store.load();
		
		this.viewa.down('form').form.findField('contract_code').setValue(contractcode);
		this.getDictContractAttachmentList().setTitle("合同附件列表("+contractcode+")");
	},
	loadDictContractForm : function(grid, record) {
		var me = this;
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	addDictContract : function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	updateDictContract : function(button) {
		var me = this;
		var record = me.getDictContractList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	saveDictContract : function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		delete data['sign_emp_name'];
		delete data['contract_custom_name'];
		delete data['contract_pay_name'];
		delete data['contact_name1'];
		delete data['contact_name2'];
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateContractAction.action':'zd/saveContractAction.action',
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
				me.getDictContractStore().load();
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
	delDictContract : function(button) {
		var me = this,records = me.getDictContractList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var contract_codes = '';
			for (var i = 0; i < records.length; i = i + 1) {
				contract_codes = contract_codes + records[i].get('contract_code') + ',';
			}
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delContractAction.action',
				params : {codes : contract_codes},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictContractStore().load();
						me.getDictContractAttachmentStore().load();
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
	
	refreshAttachment : function(button) {
		this.getDictContractAttachmentStore().load();
	},
	addContractAttachment : function(button) {
		var me = this;
		if(me.viewa.down('form').form.findField('contract_code').getValue()=='-1')
			Ext.Msg.alert('提示','请先从左侧选择合同！');
		else
			me.viewa.show();
	},
	delContractAttachment : function(button) {
		var me = this;
		var records = this.getDictContractAttachmentList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			delete data['create_emp_name'];
			var jsonString = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delContractAttamentAction.action',
				params : {jsonString : jsonString},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictContractAttachmentStore().load();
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
	saveDictContractAttachment : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		form.form.findField('file_name').setValue(form.form.findField('img').getValue());
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'zd/saveContractAttachmentAction.action',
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
				me.getDictContractAttachmentStore().load();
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
	showAttachment : function(grid, record) {
		var me = this;
		var type = record.data['file_type'];
		var code = record.get('contract_code');
		var id = record.get('item_id');
		
		if(type=='jpg'||type=='png'||type=='gif'||type=='bmp')
		{
			var requestConfig = {
				url : 'zd/downloadContractPicAction.action',
				params : {
					code : code,
					id : id
				},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var res=Ext.JSON.decode(response.responseText.trim());
						me.imgwin.down('image').setSrc(res.path+res.filename);
						me.imgwin.show();
					}
					if (success == false) {
						Ext.Msg.alert('提示','附件加载出错！');
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}
		else
		{
			var url="zd/downloadContractAttachmentAction.action";
			var para="&code="+code+"&id="+id;
			window.open("../xydyOA/downloadfile.jsp?action="+url+para,"_blank");
		}
	},
	imgwinClosing : function() {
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
	}
});