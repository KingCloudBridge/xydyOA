Ext.define('XYDYOA.controller.xydy_0702',{
			extend : 'Ext.app.Controller',
			views : ['sysMgr.ModuleMgrList','sysMgr.EditModuleMgr'],
			stores : ['RoleModule'],
			models : ['RoleModule'],
			refs : [{
					ref : "moduleMgrList",
					selector : "modulemgrlist"
					},{
					ref : "editModuleMgr",
					selector : "editmodulemgr"
					}],
			//添加事件
			init : function(currModulePage){
				var me = this;
				currModulePage.add(Ext.widget('modulemgrlist'));
				me.view = Ext.widget('editmodulemgr');
				currModulePage.add(me.view);
				me.getModuleMgrList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getModuleMgrList().down('button[action=save]').on('click',me.saveModule,me);
				me.getModuleMgrList().on('itemclick',me.display,me);
				me.view.down('filefield[name=icon]').on('change',me.put,me);
				this.control({					
				})
			},
			//刷新
			refresh : function(button) {
				var me = this;
				me.getRoleModuleStore().load();
			},
			//保存
			saveModule : function(button) {
				var me = this;
				if(!me.view.getForm().isValid()){return;}
				var module = me.view.getValues();
				Ext.Ajax.request({
					url: 'user/module/save.action',
					params: {jsonString: Ext.encode(module)},
					success: function(response, options){
						var record =me.getModuleMgrList().getSelectionModel().getLastSelected();
						record.set('module_desc', module.module_desc);
						record.set('module_icon', module.module_icon);
						record.set('run_flag', module.run_flag);
					},
					failure: function(response, options){
						Ext.Msg.alert('提示', '保存模块失败');
					}
				});
			},
			//显示
			display : function(view, record){
				var me = this;
				me.view.loadRecord(record);
				me.view.down('image').setSrc(record.get('module_icon'));
				me.view.iconPath = '';
			},
			//上传图片自动刷新
			put: function(field, value){
				var me = this;
				me.view.down('image').setLoading(true);
				me.view.getForm().submit({
					url: 'user/module/uploadIcon.action?iconPath='+encodeURI(encodeURI(me.view.iconPath)),
					method: 'POST',
					success: function(form, action) {
						me.view.down('image').setSrc(action.result.iconUrl);
						me.view.down('image').setLoading(false);
						me.view.getForm().findField('module_icon').setValue(action.result.iconUrl);
						me.view.iconPath = action.result.iconPath;
						},
						failure: function(form, action){
							me.view.down('image').setLoading(false);
							me.view.getForm().findField('module_icon').setValue('');
						}
				});
			}
});