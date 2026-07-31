Ext.define('XYDYOA.controller.xydy_0606', {
	extend: 'Ext.app.Controller',
	views: ['medicine.DictCasCatalogList','medicine.DictCassetteCode','medicine.DictCasCodeList',
	        'medicine.EditAddDictCas'],
	stores: ['DictCasCatalog','DictCasCode'],
	models: ['DictCasCatalog','DictCasCode'],
	refs: [
	       	  {ref: "DictCasCatalogList",
				selector: "dictcascataloglist"
			},{ref: "DictCassetteCode",
				selector: "dictcassettecode"
			},{ref: "DictCasCodeList",
				selector: "dictcascodelist"
			},{ref: "EditAddDictCas",
				selector: "editadddictcas"
			}
	],
	
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictcassettecode'));
		me.addView = Ext.widget('editadddictcas');
		me.getDictCassetteCode().down('button[action=add]').on('click',me.add,me);
		me.getDictCassetteCode().down('button[action=del]').on('click',me.del,me);
		me.getEditAddDictCas().down('button[action=save]').on('click',me.save,me);
		me.getDictCasCatalogList().on('itemclick',me.getDictCasCataList,me);
		me.getDictCasCodeList().on('itemdblclick',me.editRecord,me);
		me.getDictCasCodeList().on('itemmouseenter',me.showlogts,me);
		me.getEditAddDictCas().down('textfield[name=code]').on('blur',me.showlogtip,me);
		me.getEditAddDictCas().down('textfield[name=name]').on('blur',me.createPYCode,me);
		me.getDictCasCodeStore().load();
		this.control({});
	},
	getDictCasCataList : function(grid, record) {
		var me = this;
		var catalog = record.get('catalog');
		me.getDictCasCodeStore().on('beforeload',function(store,options) {
			 var new_params = { catalog: catalog };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getDictCasCodeStore().load();
	},
	add: function(button) {
		var me = this;
		me.addView.setTitle('<span class="commoncss">添加字典</span>');
		var empty='';
		me.getEditAddDictCas().down('textfield[name=catalog]').setValue(empty);
		me.getEditAddDictCas().down('textfield[name=code]').setValue(empty);
		me.getEditAddDictCas().down('textfield[name=name]').setValue(empty);
		me.getEditAddDictCas().down('textfield[name=py_code]').setValue(empty);
		me.addView.saveOrUpdate = '0';
		me.addView.down('form').form.reset();
//		me.addView.down('textfield[name=dict_desc]').setDisabled(true);
		me.getEditAddDictCas().down('textfield[name=catalog]').setDisabled(false);
		me.getEditAddDictCas().down('textfield[name=code]').setDisabled(false);
		records = me.getDictCasCatalogList().getSelectionModel().getSelection();
		if (!Ext.isEmpty(records)){
			var data =records[0].data;
			var catalog=data['catalog'];
			me.addView.down('textfield[name=catalog]').setValue(catalog);
		}
		me.addView.show();
	},
	save:  function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		var jsonData = '';
		var urlSave= '';
		if(win.saveOrUpdate=='1'){
			data.catalog = me.getEditAddDictCas().down('hidden[name=catalogHidden]').getValue();
			data.code = me.getEditAddDictCas().down('hidden[name=codeHidden]').getValue();
			delete data['catalogHidden'];
			delete data['codeHidden'];
			jsonData = Ext.JSON.encode(data);
			urlSave = 'zd/updateDictCasAction.action';
		}
		else{
			jsonData = Ext.JSON.encode(data);
			urlSave = 'zd/saveAddDictCasAction.action';
		};
		form.getForm().submit({
			clientValidation: true,
			url : urlSave,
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
				me.getDictCasCatalogStore().load();	
				var catalog = data['catalog'];
				me.getDictCasCodeStore().on('beforeload',function(store,options) {
					 var new_params = { catalog: catalog };
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getDictCasCodeStore().load();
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
	editRecord :  function(grid,record) {
		var me = this;
		me.addView.saveOrUpdate = '1';
		me.addView.setTitle('<span class="commoncss">修改字典</span>');
		records = me.getDictCasCodeList().getSelectionModel().getSelection();
		var data =records[0].data;
		data.catalogHidden = data.catalog;
		data.codeHidden = data.code;
		me.getEditAddDictCas().down('hidden[name=catalogHidden]').setValue(data.catalogHidden);
		me.getEditAddDictCas().down('hidden[name=codeHidden]').setValue(data.codeHidden);
		me.addView.down('textfield[name=dict_desc]').setDisabled(false);
		me.getEditAddDictCas().down('button[action=save]').setDisabled(false);
		me.getEditAddDictCas().down('textfield[name=catalog]').setDisabled(true);
		me.getEditAddDictCas().down('textfield[name=code]').setDisabled(true);
		me.addView.down('form').loadRecord(record);
		me.addView.show();
	},
	del: function(button) {
		var me = this, 
		records = me.getDictCasCodeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		var catalog = data.catalog;
		delete data['catalogHidden'];
		delete data['codegHidden'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的(编号：'+records[0].get('code')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
			clientValidation : true,
			url : 'zd/delDictCasCodeAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
					me.getDictCasCodeStore().remove(records);
					if(me.getDictCasCodeStore().getCount()<1){
						me.getDictCasCodeStore().on('beforeload',function(store,options) {
							var new_params = { catalog: '' };
					        Ext.apply(store.proxy.extraParams, new_params);
					    });
						me.getDictCasCodeStore().load();
					}
				
				me.getDictCasCatalogStore().load();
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
	showlogts: function(field,record, t){
		Ext.QuickTips.init(); 
			Ext.QuickTips.register({ 
                 target : field.el,
                 title: '提示',
                 text : "双击可修改",
                 showDelay: 1000,
                 dismissDelay: 1000
            })  
	},
	showlogtip : function(){
		var me = this;
		var catalog = me.addView.down('textfield[name=catalog]').getValue();
		var code = me.addView.down('textfield[name=code]').getValue();
		var par={ "catalog":catalog,
					  "code":code};
		Ext.Ajax.request( {
			url : 'zd/getDictCasListAction.action',
			params: {jsonString : Ext.JSON.encode(par)},
			callback : function(option, success, response) {
				var result = Ext.decode(response.responseText).result.length;
				if (result == 1){
					Ext.Msg.alert('提示','您选择的字典编号已经存在，请重新输入新的编号！');
					me.getEditAddDictCas().down('button[action=save]').setDisabled(true);
				} else {
					me.getEditAddDictCas().down('button[action=save]').setDisabled(false);
				}
			}
		});
	},
	createPYCode:function(){
		var me = this;
		var namestr=me.addView.down('textfield[name=name]').getValue();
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
		me.addView.down('textfield[name=py_code]').setValue(codestr);
	}
	
})