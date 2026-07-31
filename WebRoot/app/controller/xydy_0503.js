Ext.define('XYDYOA.controller.xydy_0503', {
			extend : 'Ext.app.Controller',
			views : ['dict.DictDeptList','dict.EditDictDept'],
			stores : ['DictDept','Public'],
			models : ['DictDept','Public'],
			refs : [{
					 ref : "dictDeptList",
					 selector : "dictdeptlist"
					},{
						 ref : "editDictdept",
						 selector : "editdictdept"
						}],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('dictdeptlist'));
				
				me.view = Ext.widget('editdictdept');
				me.view.down('button[action=save]').on('click',me.saveDictDept,me);
				
				me.getDictDeptList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getDictDeptList().down('button[action=addDept]').on('click',me.addDictDept,me);
				me.getDictDeptList().down('button[action=updateDept]').on('click',me.updateDictDept,me);
				me.getDictDeptList().down('button[action=delDept]').on('click',me.delDictDept,me);
				me.getDictDeptList().on('itemdblclick',me.loadDictDeptForm,me);
				me.view.down('textfield[name=name]').on('blur',me.createPYCode,me);
				this.control({});
			},
			refresh : function(button) {
				var me = this;
				me.getDictDeptStore().load();
			},
			loadDictDeptForm : function(grid, record) {
				var me = this;
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
			},
			addDictDept : function(button) {
				var me = this;
				me.view.saveOrUpdate = '0';
				me.view.down('form').form.reset();
				me.view.show();
			},
			updateDictDept : function(button) {
				var me = this,record = me.getDictDeptList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
				
			},
			saveDictDept : function(button) {
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				var jsonData = Ext.JSON.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'zd/updateDeptAction.action':'zd/saveDeptAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getDictDeptStore().load();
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
			delDictDept : function(button) {
				var me = this,records = me.getDictDeptList().getSelectionModel().getSelection();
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
						url : 'zd/delDeptAction.action',
						params : {codes : codes},
						method : 'POST',
						callback : function(options, success, response) {
							if (success == true) {
								var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								me.getDictDeptStore().load();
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