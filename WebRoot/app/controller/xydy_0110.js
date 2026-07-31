/**
 * 产品字典管理
 */
Ext.define('XYDYOA.controller.xydy_0110',{
			extend : 'Ext.app.Controller',
			views : ['material.SupplierMgrList','material.EditSupplierMgr'],
			stores : ['MSupplier'],
			models : ['MSupplier'],
			refs : [{
					ref : "supplierMgrList",
					selector : "suppliermgrlist"
					},{
					ref : "editSupplierMgr",
					selector : "editsuppliermgr"
					}],
			//添加事件
			init : function(currModulePage){
				var me = this;
				currModulePage.add(Ext.widget('suppliermgrlist'));
				
				me.view = Ext.widget('editsuppliermgr');
				me.view.down('button[action=save]').on('click',me.saveSupplier,me);
				
				me.getSupplierMgrList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getSupplierMgrList().down('button[action=addSupplier]').on('click',me.addSupplier,me);
				me.getSupplierMgrList().down('button[action=updateSupplier]').on('click',me.updateSupplier,me);
				me.getSupplierMgrList().down('button[action=delSupplier]').on('click',me.delSupplier,me);
				me.getSupplierMgrList().on('itemdblclick',me.loadSupplierForm,me);

				this.control({})
			},
			refresh : function(button) {
				var me = this;
				me.getMSupplierStore().load();
			},
			loadSupplierForm : function(grid, record) {
				var me = this;
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
			},
			addSupplier : function(button) {
				var me = this;
				me.view.saveOrUpdate = '0';
				me.view.down('form').form.reset();
				me.view.show();
			},
			updateSupplier : function(button) {
				var me = this,record = me.getSupplierMgrList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				me.view.saveOrUpdate = '1';
				me.view.down('form').loadRecord(record);
				me.view.show();
				
			},
			saveSupplier : function(button) {
				var me = this,win = button.up('window'), 
				form = win.down('form');
				var data = form.getValues();
				var jsonData = Ext.JSON.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : (win.saveOrUpdate=='1')?'zd/updateSupplier.action':'zd/saveSupplier.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						win.close();
						me.getMSupplierStore().load();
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
			delSupplier : function(button) {
				var me = this,record = me.getSupplierMgrList().getSelectionModel().getLastSelected();
				if (Ext.isEmpty(record)) {
					Ext.Msg.alert('请选择要修改的数据！');
					return;
				}
				if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
					
					var requestConfig = {
						clientValidation : true,
						url : 'zd/delSupplier.action',
						params : {sId : record.get('id')},
						method : 'POST',
						callback : function(options, success, response) {
							if (success == true) {
								var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
								sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
								me.getMSupplierStore().load();
							}
							if (success == false) {
								var msg = ['删除失败！'];
								alert(msg.join(''));
							}
						}
					}
					Ext.Ajax.request(requestConfig);
				}}));
			}
});