Ext.define('XYDYOA.controller.xydy_0604', {
	extend: 'Ext.app.Controller',
	views: ['medicine.DictYhManufactureList','medicine.EditDictYhManufacture'],
	stores: ['DictYhManufacture'],
	models: ['DictYhManufacture'],
	refs: [{
		ref: "dictYhManufactureList",
		selector: "dictyhmanufacturelist"
	}],
	init:function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictyhmanufacturelist'));
		me.view = Ext.widget('editdictyhmanufacture');
		me.getDictYhManufactureList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictYhManufactureList().down('button[action=add]').on('click',me.add,me);
		me.getDictYhManufactureList().down('button[action=update]').on('click',me.update,me,me);
		me.getDictYhManufactureList().down('button[action=del]').on('click',me.del,me);
		me.getDictYhManufactureList().on('itemdblclick',me.loadview,me);
		me.getDictYhManufactureList().down('button[action=query]').on('click',me.query,me);
		me.getDictYhManufactureList().down('button[action=reset]').on('click',me.reset,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('textfield[name=name]').on('blur',me.createPYCode,me);
		this.control({
		})
	},
	//刷新
	refresh: function(button) {
		var me = this;
		me.getDictYhManufactureStore().load();
	},
	//查询
	query: function(button) {
		var me = this;
		me.getDictYhManufactureStore().on('beforeload',function(store,options){
			var Manufacture_list = {"manufacture_name":me.getDictYhManufactureList().down('textfield[name=manufacture_name]').getValue()};
			var new_params = {jsonString: Ext.JSON.encode(Manufacture_list)};
			Ext.apply(store.proxy.extraParams, new_params);
		})
		 me.getDictYhManufactureStore().loadPage(1);
	},
	//重置
	reset: function(button) {
		var me = this;
		me.getDictYhManufactureList().down('textfield[name=manufacture_name]').reset();
	},
	//添加
	add: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加药品厂家信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	//修改
	update: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药品厂家信息</span>');
		record = me.getDictYhManufactureList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要修改的数据！');
					return;
				}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	//双击打开
	loadview: function(grid,record) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药品厂家信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	//保存
	save: function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url : (win.saveOrUpdate=='1')?'medicine/updateyhmanufactureAction.action':'medicine/saveyhmanufactureAction.action',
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
				me.getDictYhManufactureStore().load();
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
		var me = this,records = me.getDictYhManufactureList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的药品厂家(编号:'+records[0].get('code')+')(名称：'+records[0].get('name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'medicine/delyhmanufactureAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						me.getDictYhPartinfoStore().load();
						me.getDictYhManufactureStore().remove(records);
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
	//生成拼音code
	createPYCode:function(){
		var me = this;
		var namestr=me.view.down('textfield[name=name]').getValue();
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
//	//生成拼音code
//	PYCode:function(i){
//		var me = this;
//		var namestr=me.getDictYhManufactureStore().data.items[i].data.name;
//		var PY = XYDYOA.tinyCfg.PYCode;
//		var len=namestr.length;
//		var codestr='';
//		for(var i=0;i<len;i=i+1)
//		{
//			var tempnamestr=namestr.substr(i,1);
//			var tempcodestr='';
//			for(var t in PY)
//			{
//				if(PY[t].indexOf(tempnamestr)!=-1)
//				{
//					tempcodestr=t.substr(0,1).toUpperCase();
//					break;
//				}
//			}
//			codestr+=tempcodestr;
//		}
//		return codestr;
//	},
//	//保存
//	save: function(button) {
//		var me = this, win = button.up('window');
//		form = win.down('form');
//		var length = me.getDictYhManufactureStore().data.length;
//		for (var i=0;i<length;i++){
//		var data = me.getDictYhManufactureStore().data.items[i].data;
//		data.py_code = me.PYCode(i);
//		var jsonData = Ext.JSON.encode(data);
//		form.getForm().submit({
//			clientValidation: true,
//			url : (win.saveOrUpdate=='1')?'medicine/updateyhmanufactureAction.action':'medicine/saveyhmanufactureAction.action',
//			params : {
//				jsonString : jsonData
//			},
//			method : 'POST',
//			waitMsg : '数 据 载 入 中.......',
//			successProperty : 'success',
//			success : function(form, action) {
//				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
//				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//				win.close();
//				me.getDictYhManufactureStore().load();
//			},
//			failure : function(form, action) {
//				if (action.failureType == 'server') {
//					Ext.Msg.alert('提示', '保存失败,服务器端错误');
//				}
//				if (action.failureType == 'connect') {
//					Ext.Msg.alert('连接错误', '指定路径连接错误!');
//				}
//				if (action.failureType == 'client') {
//					Ext.Msg.alert('提示', '数据错误，非法提交');
//				}
//			}
//		})
//		};
//	}
})