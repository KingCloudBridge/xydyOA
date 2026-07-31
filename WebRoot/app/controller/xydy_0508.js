/**
 * 联系人信息字典controller
 * @author Pumbaa
 * 2015-5-18 14:09:48
 */
Ext.define('XYDYOA.controller.xydy_0508', {
	extend : 'Ext.app.Controller',
	views : ['dict.DictContactsList', 'dict.EditDictContacts'],
	stores : ['DictContacts', 'Public','AgencyFilterData'],
	models : ['DictContacts', 'Public','Common'],
	requires: [
       'XYDYOA.store.EmployeeData'
   ],
	refs : [{
		ref : "dictContactsList",
		selector : "dictcontactslist"
	},{
		ref : "editDictContacts",
		selector : "editdictcontacts"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('dictcontactslist'));
		me.view = Ext.widget('editdictcontacts');
		
		me.getDictContactsList().on('itemdblclick',me.loadDictContactsForm,me);
		me.getDictContactsList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictContactsList().down('button[action=addContacts]').on('click',me.addDictContacts,me);
		me.getDictContactsList().down('button[action=updateContacts]').on('click',me.updateDictContacts,me);
		me.getDictContactsList().down('button[action=delContacts]').on('click',me.delDictContacts,me);
		me.view.down('button[action=save]').on('click',me.saveDictContacts,me);
		me.view.down('textfield[name=cont_name]').on('blur',me.createPYCode,me);
		this.control({});
		
		me.getDictContactsStore().on('beforeload', function(store, options) {
			var empcode = Ext.util.Cookies.get('empSn');
			var new_params = {
					code : empcode
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
		
		//me.view.down('selector[name=agencyref]').getStore().filter('code_ref', Ext.util.Cookies.get('empSn'));
		var agencystore=me.getAgencyFilterDataStore();
		agencystore.clearFilter();
		agencystore.filter('code_ref', Ext.util.Cookies.get('empSn'));
		me.view.down('selector[name=agencyref]').store = agencystore;
	},
	refresh : function(button) {
		var me = this;
		me.getDictContactsStore().currentPage=1;
		me.getDictContactsStore().load();
	},
	loadDictContactsForm : function(grid, record) {
		var me = this;
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('selector[name=agencyref]').setReadOnly(true);
		me.view.show();
	},
	addDictContacts : function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('selector[name=agencyref]').setReadOnly(false);
		me.view.show();
	},
	updateDictContacts : function(button) {
		var me = this;
		var records = me.getDictContactsList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(records[0]);
		me.view.down('selector[name=agencyref]').setReadOnly(true);
		me.view.show();
	},
	saveDictContacts : function(button) {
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
				me.getDictContactsStore().load();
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
	delDictContacts : function(button) {
		var me = this,records = me.getDictContactsList().getSelectionModel().getSelection();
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
			console.log(jsonData);
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delContactsAction.action',
				params : {jsonString : jsonData,code:agencyid},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictContactsStore().load();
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
	createPYCode:function(){
		var me = this;
		var namestr=me.view.down('textfield[name=cont_name]').getValue();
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
	}
});