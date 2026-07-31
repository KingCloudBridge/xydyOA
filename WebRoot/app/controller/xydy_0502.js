Ext.define('XYDYOA.controller.xydy_0502', {
			extend : 'Ext.app.Controller',
			views : ['dict.DictEmployeeList','dict.EditDictEmployee'],
			stores : ['DictEmployee','DeptData','EmployeeData','Public','Role'],
			models : ['DictEmployee','Common','Public','Role'],
			requires: [
					   'XYDYOA.store.DeptData',
		               'XYDYOA.store.EmployeeData'
		              ],
			refs : [{
						ref : "dictEmployeeList",
						selector : "dictemployeelist"
					},{
						ref : "editDictEmployee",
						selector : "editdictemployee"
					}
//					,{
//						ref : "Query",
//						selector : "#Query"
//					}
					],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('dictemployeelist'));
				me.view = Ext.widget('editdictemployee');
				//me.getQuery().on("click", me.refresh, me);
				me.getDictEmployeeList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getDictEmployeeList().down('button[action=query]').on('click',me.query,me);
				me.getDictEmployeeList().down('button[action=reset]').on('click',me.reset,me);
				me.getDictEmployeeList().down('button[action=addEmployee]').on('click',me.addDictEmployee,me);
				me.view.down('button[action=save]').on('click',me.saveDictEmployee,me);
				me.getDictEmployeeList().down('button[action=updateEmployee]').on('click',me.updateDictEmployee,me);
				me.getDictEmployeeList().down('button[action=delEmployee]').on('click',me.delDictEmployee,me);
				me.getDictEmployeeList().on('itemdblclick',me.loadDictEmployeeForm,me);
				me.getEditDictEmployee().down('textfield[name=name]').on('blur',me.createPYCode,me);
				this.control({
//					'dictemployeelist button[action=refresh]' : {click : me.refresh}
//					'dictemployeelist button[action=addEmployee]' : {click : me.addDictEmployee},
//					'dictemployeelist' : {itemdblclick : me.loadDictEmployeeForm},
//					'editdictemployee button[action=save]' : {click : me.saveDictEmployee},
//					'dictemployeelist button[action=updateEmployee]' : {click : me.updateDictEmployee},
//					'dictemployeelist button[action=delEmployee]' : {click : me.delDictEmployee}
				});
			},
			//查询
			query : function(button){
				var me=this;
				var submitValue = me.getDictEmployeeList().down('form').getValues();
				var jsonData = Ext.JSON.encode(submitValue);
				me.getDictEmployeeStore().on('beforeload', function (store, options) {
			        var new_params = {jsonString: jsonData};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getDictEmployeeStore().load();
			},
			reset : function(button){
				var me = this;
				me.getDictEmployeeList().down('form').form.reset();
			},
			refresh : function(button) {
				var me = this;
				me.getDictEmployeeList().down('form').form.reset();
				var submitValue = me.getDictEmployeeList().down('form').getValues();
				var jsonData = Ext.JSON.encode(submitValue);
				me.getDictEmployeeStore().on('beforeload', function (store, options) {
			        var new_params = {jsonString: jsonData};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });				
				me.getDictEmployeeStore().load();
			},
			loadDictEmployeeForm : function(grid, record) {
				var me = this;
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
			},
			addDictEmployee : function(button) {
				var me = this;
				me.view.saveOrUpdate = '0';
				me.view.down('form').form.reset();
				me.view.show();
			},
			updateDictEmployee : function(button) {
				var me = this,record = me.getDictEmployeeList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
			},
			saveDictEmployee : function(button) {
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				delete data['report_to_ref'];
				delete data['dept_code_ref'];
				var jsonData = Ext.JSON.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'zd/updateEmployeeAction.action':'zd/saveEmployeeAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getDictEmployeeStore().load();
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
			delDictEmployee : function(button) {
				var me = this,records = me.getDictEmployeeList().getSelectionModel().getSelection();
				if (Ext.isEmpty(records)) {
					Ext.Msg.alert('请选择要删除的数据！');
					return;
				}
				if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
					var codes = '';
					for (var i = 0; i < records.length; i++) {
						codes = codes + records[i].get('code') + ',';
					}
					var requestConfig = {
						clientValidation : true,
						url : 'zd/delEmployeeAction.action',
						params : {codes : codes},
						method : 'POST',
						callback : function(options, success, response) {
							if (success == true) {
								var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								me.getDictEmployeeStore().load();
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
				var namestr=me.getEditDictEmployee().down('textfield[name=name]').getValue();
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
				me.getEditDictEmployee().down('textfield[name=py_code]').setValue(codestr);
			}
});