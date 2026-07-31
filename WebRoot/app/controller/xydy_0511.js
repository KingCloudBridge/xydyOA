Ext.define('XYDYOA.controller.xydy_0511', {
			extend : 'Ext.app.Controller',
			views : ['dict.DictTeamMemberList','dict.EditDictTeamMember'],
			stores : ['DictTeamMember','EmployeeData'],
			models : ['DictTeamMember','Common'],
			refs : [{
					ref : "dictTeamMemberList",
					selector : "dictteammemberlist"
					},{
					ref : "editDictTeamMember",
					selector : "editdictteammember"
					}],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('dictteammemberlist'));
				
				me.view = Ext.widget('editdictteammember');
				me.view.down('button[action=save]').on('click',me.saveDict,me);
				me.view.down('textfield[name=team_name]').on('blur',me.createPYCode,me);

				me.getDictTeamMemberList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getDictTeamMemberList().down('button[action=add]').on('click',me.addDict,me);
				me.getDictTeamMemberList().down('button[action=update]').on('click',me.updateDict,me);
				me.getDictTeamMemberList().down('button[action=del]').on('click',me.delDict,me);
				me.getDictTeamMemberList().on('itemdblclick',me.loadForm,me);
				this.control({});
			},
			refresh : function(button) {
				var me = this;
				me.getDictTeamMemberStore().load();
			},
			loadForm : function(grid, record) {
				var me = this;
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.down('form').getForm().findField('emp_name').setReadOnly(true);
				me.view.down('form').getForm().findField('role_desc').setReadOnly(true);
				me.view.show();
			},
			addDict : function(button) {
				var me = this;
				me.view.saveOrUpdate = '0';
				me.view.down('form').form.reset();
				me.view.down('form').getForm().findField('emp_name').setReadOnly(false);
				me.view.down('form').getForm().findField('role_desc').setReadOnly(false);
				me.view.show();
			},
			updateDict : function(button) {
				var me = this,record = me.getDictTeamMemberList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.down('form').getForm().findField('emp_name').setReadOnly(true);
				me.view.down('form').getForm().findField('role_desc').setReadOnly(true);
				me.view.show();
			},
			saveDict : function(button) {
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				delete data['emp_name'];
				var jsonData = Ext.JSON.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'zd/updateCProjectTeamMemberAction.action':'zd/saveCProjectTeamMemberAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getDictTeamMemberStore().load();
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
			delDict : function(button) {
				var me = this,record = me.getDictTeamMemberList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要删除的数据！');
					return;
				}
				if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
					var requestConfig = {
						clientValidation : true,
						url : 'zd/delTeamAction.action',
						params : {codes : record.get('team_code')},
						method : 'POST',
						callback : function(options, success, response) {
							if (success == true) {
								var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								me.getDictTeamMemberStore().load();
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
				var namestr=me.view.down('textfield[name=team_name]').getValue();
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