Ext.define('XYDYOA.controller.xydy_0513',{
	extend: 'Ext.app.Controller',
	views : ['dict.DictManagerAuthorityList','dict.DictManagerAuthorityEmpList','dict.EditDictManagerAuthority'],
	stores: ['DictManagerAuthority','DictManagerAuthorityEmp','Public'],
	models: ['DictManagerAuthority','DictManagerAuthorityEmp','Public'],
	requires: [
               'XYDYOA.store.EmployeeData'
           ],
	refs: [{
		ref: "dictManagerAuthorityEmpList",
		selector: "dictmanagerauthorityemplist"
	},{
		ref: "dictManagerAuthorityList",
		selector: "dictmanagerauthoritylist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictmanagerauthoritylist'));
		currModulePage.add(Ext.widget('dictmanagerauthorityemplist'));
		me.view = Ext.widget('editdictmanagerauthority')
		me.getDictManagerAuthorityList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictManagerAuthorityList().down('button[action=addManager]').on('click',me.add,me);
		me.getDictManagerAuthorityList().down('button[action=delManager]').on('click',me.del,me);
		me.getDictManagerAuthorityEmpList().down('button[action=refresh]').on('click',me.refreshEmp,me);
		me.getDictManagerAuthorityEmpList().down('button[action=addEmployee]').on('click',me.addEmp,me);
		me.getDictManagerAuthorityEmpList().down('button[action=delEmployee]').on('click',me.delEmp,me);
		
		me.getDictManagerAuthorityList().on('itemclick',me.loadEmp,me);
		
		me.getDictManagerAuthorityEmpList().on('itemclick',me.setEmp,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		this.control({
		});	
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.getDictManagerAuthorityStore().load();
		me.getDictManagerAuthorityEmpStore().removeAll();
	},
	//添加
	add: function(button){
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	//击打开员工
	loadEmp: function(frid, record){
		var me = this;
		//打开员工
		var manager_code = record.get('manager_code');
//		me.getDictManagerAuthorityEmpStore().loadPage(1);
		me.getDictManagerAuthorityEmpStore().on('beforeload', function (store, options) {
	        var new_params = { manager_code: manager_code };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictManagerAuthorityEmpStore().loadPage(1);
	},
	//删除
	del: function(button){
		var me = this,record = me.getDictManagerAuthorityList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var length = me.getDictManagerAuthorityEmpStore().data.length-1;
		
		if (Ext.Msg.confirm('提示', '确定你选择的经理:('+record[0].get('manager_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var obj = {manager_code:'',emp_code:''};
			obj.manager_code = record[0].get('manager_code');
			for(length;length>=0;length--){
				obj.emp_code = me.getDictManagerAuthorityEmpStore().data.items[length].data.emp_code;
				var jsonData = Ext.JSON.encode(obj);
				var requestConfig = {
					clientValidation : true,
					url : 'zd/delDictManagerAuthorityListAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					callback : function(options, success, response) {
						if (success == true) {
							var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
							sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//							me.getDictManagerAuthorityStore().load();
//							me.getDictManagerAuthorityEmpStore().load();
							me.getDictManagerAuthorityStore().remove(record);
							me.getDictManagerAuthorityEmpStore().removeAll();
							}
						if (success == false) {
							var msg = ['删除失败！'];
							alert(msg.join(''));
						}
					}
				}
				Ext.Ajax.request(requestConfig);
			}
		}}));
		
	},
	//保存
	save: function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var obj = {manager_code:'',emp_code:''};
		obj.manager_code = form.getValues().emp_code[0];
		obj.emp_code = form.getValues().emp_code[1];
		var jsonData = Ext.JSON.encode(obj);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateEventTypeAction.action':'zd/saveDictManagerAuthorityListAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictManagerAuthorityStore().load();
				me.getDictManagerAuthorityEmpStore().load();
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
	//刷新经理——员工
	refreshEmp: function(button){
		var me = this;
		me.getDictManagerAuthorityEmpStore().load();
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').hiddenEl.setValue('');
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').setValue('');
	},
	//添加经理——员工
	addEmp: function(button){
		var me = this,record = me.getDictManagerAuthorityList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择经理，再添加员工！');
			return;
		}
		var emp_code = me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').hiddenEl.getValue('');
		if (Ext.isEmpty(emp_code)) {
			Ext.Msg.alert('提示','不选择员工怎么添加呢？');
			return;
		}
		var manager_code = record[0].get('manager_code')
		var obj = {manager_code:'',emp_code:''};
		obj.manager_code = manager_code;
		obj.emp_code = emp_code;
		var jsonData = Ext.JSON.encode(obj);
		Ext.Ajax.request({
			url: 'zd/saveDictManagerAuthorityEmpListAction.action',
			params : {jsonString : jsonData},
			callback: function(option, success, response){
				if(success == true){
//						td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">同步成功</a>';
					me.getDictManagerAuthorityEmpStore().load();
				}else{
//						td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">同步失败</a>';
				}
			}
		});
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').hiddenEl.setValue('');
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').setValue('');
	},
	//删除经理——员工
	delEmp: function(button){
		var me = this,record = me.getDictManagerAuthorityEmpList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = record[0].data;
		delete data['emp_name'];
		delete data['position'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的员工ID:('+record[0].get('emp_code')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delDictManagerAuthorityEmpListAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						me.getDictManagerAuthorityEmpStore().load();
						me.getDictManagerAuthorityEmpStore().remove(record);
						me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').hiddenEl.setValue('');
						me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').setValue('');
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
	//点击传值给员工框
	setEmp: function(frid, record){
		var me = this;
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').hiddenEl.setValue(record.get('emp_code'));
		me.getDictManagerAuthorityEmpList().down('selector[name=emp_name]').setValue(record.get('emp_name'));
	}
});