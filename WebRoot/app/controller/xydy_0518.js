Ext.define('XYDYOA.controller.xydy_0518', {
			extend : 'Ext.app.Controller',
			views : ['dict.DictProjectList','dict.EditDictProject'],
			stores : ['DictProject','Public'],
			models : ['DictProject','Public'],
			refs : [{
					 ref : "dictProjectList",
					 selector : "dictprojectlist"
					},{
						 ref : "editDictproject",
						 selector : "editdictproject"
						}],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('dictprojectlist'));
				
				me.view = Ext.widget('editdictproject');
				me.view.down('button[action=save]').on('click',me.saveDictProject,me);
				
				me.getDictProjectList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getDictProjectList().down('button[action=addProject]').on('click',me.addDictProject,me);
				me.getDictProjectList().down('button[action=updateProject]').on('click',me.updateDictProject,me);
				me.getDictProjectList().down('button[action=delProject]').on('click',me.delDictProject,me);
				me.getDictProjectList().on('itemdblclick',me.loadDictProjectForm,me);
				me.view.down('textfield[name=name]').on('blur',me.createPYCode,me);
				this.control({});
			},
			refresh : function(button) {
				var me = this;
				me.getDictProjectStore().load();
			},
			loadDictProjectForm : function(grid, record) {
				var me = this;
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
			},
			addDictProject : function(button) {
				var me = this;
				me.view.saveOrUpdate = '0';
				me.view.down('form').form.reset();
				me.view.show();
			},
			updateDictProject : function(button) {
				var me = this,record = me.getDictProjectList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
				
			},
			saveDictProject : function(button) {
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				var jsonData = Ext.JSON.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'zd/updateProjectAction.action':'zd/saveProjectAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getDictProjectStore().load();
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
			delDictProject : function(button) {
				var me = this,records = me.getDictProjectList().getSelectionModel().getSelection();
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
						url : 'zd/delProjectAction.action',
						params : {codes : codes},
						method : 'POST',
						callback : function(options, success, response) {
							if (success == true) {
								var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								me.getDictProjectStore().load();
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
				me.view.down('textfield[name=d_code]').setValue(codestr);
			}
});