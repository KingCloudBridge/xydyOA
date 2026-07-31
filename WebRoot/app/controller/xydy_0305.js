Ext.define('XYDYOA.controller.xydy_0305', {
	extend : 'Ext.app.Controller',
	views : ['market.ProjectBidList','market.EditProjectBid'],
	stores : ['ProjectBid','EmployeeData'],
	models : ['ProjectBid','Common'],
	requires: ['XYDYOA.store.EmployeeData'],
	refs : [{
		ref : "projectBidList",
		selector : "projectbidlist"
	},{
		ref : "editProjectBid",
		selector : "editprojectbid"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('projectbidlist'));
		me.editwin = Ext.widget('editprojectbid');
		
		me.getProjectBidList().on('itemdblclick',me.loadProjectBidForm,me);
		me.getProjectBidList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getProjectBidList().down('button[action=addProjectBid]').on('click',me.addProjectBid,me);
		me.getProjectBidList().down('button[action=updateProjectBid]').on('click',me.updateProjectBid,me);
		me.getProjectBidList().down('button[action=delProjectBid]').on('click',me.delProjectBid,me);
		me.getProjectBidList().down('button[action=dlAttachment]').on('click',me.dlAttachment,me);
		me.getProjectBidList().down('button[action=search]').on('click',me.search,me);
		me.getProjectBidList().down('button[action=reset]').on('click',me.reset,me);
		me.editwin.down('button[action=save]').on('click',me.saveProjectBid,me);
		this.control({});
		
		var store=me.getProjectBidStore();
		store.on('beforeload', function(store, options) {
			var fromdate = me.getProjectBidList().down('datefield[name=fromdate]').getValue();
			var thrudate = me.getProjectBidList().down('datefield[name=thrudate]').getValue();
			var new_params = {
					fromdate : fromdate,
					thrudate : thrudate
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
	},
	refresh : function(button) {
		var me = this;
		me.reset(button);
		me.search(button);
	},
	loadProjectBidForm : function(grid, record) {
		var me = this;
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(record);
		me.editwin.show();
	},
	addProjectBid : function(button) {
		var me = this;
		me.editwin.saveOrUpdate = '0';
		me.editwin.down('form').form.reset();
		me.editwin.show();
	},
	updateProjectBid : function(button) {
		var me = this;
		var records = me.getProjectBidList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(records[0]);
		me.editwin.show();
	},
	saveProjectBid : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		
		//delete data['prj_code_ref'];
		data['file_name']=form.form.findField('attachment').getValue();
	
		var jsonData = Ext.JSON.encode(data);
		
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'market/updateProjectBidAction.action':'market/saveProjectBidAction.action',
			params : {
				jsonString : jsonData,
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getProjectBidStore().load();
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
	delProjectBid : function(button) {
		var me = this;
		var records = me.getProjectBidList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			delete data['hit_notify_attachment'];
			var jsonData = Ext.JSON.encode(data);
			
			var requestConfig = {
				clientValidation : true,
				url : 'market/delProjectBidAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getProjectBidStore().load();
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
	dlAttachment : function(button) {
		var me = this;
		var records = me.getProjectBidList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要查看的数据！');
			return;
		}
		if (records[0].data['file_name']=='') {
			Ext.Msg.alert('提示','没有保存附件！');
			return;
		}
		var code=records[0].data['prj_code'];
		var url="market/downloadProjectBidAttachmentAction.action";
		var para="&code="+code;
		window.open("../xydyOA/downloadfile.jsp?action="+url+para,"_blank");
	},
	search : function(button) {
		var me = this;
		me.getProjectBidStore().currentPage=1;
		me.getProjectBidStore().load();
	},
	reset : function(button) {
		var me = this;
		me.getProjectBidList().down('datefield[name=fromdate]').setValue('');
		me.getProjectBidList().down('datefield[name=thrudate]').setValue('');
	}
});