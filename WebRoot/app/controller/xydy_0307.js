Ext.define('XYDYOA.controller.xydy_0307', {
	extend : 'Ext.app.Controller',
	views : ['market.WorkLogsList','market.EditWorkLogs'],
	stores : ['WorkLogs','DictManagerAuthorityEmp','Public','AgencyFilterData','ContactsFilterData'],
	models : ['WorkLogs','DictManagerAuthorityEmp','Public','Common'],
	refs : [{
			 ref : "workLogsList",
			 selector : "worklogslist"
			},{
			 ref : "editWorkLogs",
			 selector : "editworklogs"
			}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('worklogslist'));
		
		me.view = Ext.widget('editworklogs');
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('selector[name=agency_name]').on('select',me.cascadeContact,me);
		
		me.getWorkLogsList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getWorkLogsList().down('button[action=update]').on('click',me.update,me);
		me.getWorkLogsList().down('button[action=del]').on('click',me.del,me);
		me.getWorkLogsList().on('itemdblclick',me.loadData,me);
		me.getWorkLogsList().on('itemclick',me.getRecord,me);
		me.getWorkLogsList().down('combo[name=empCode]').on('render', me.loadEmp,me);
		this.control({});
		
		me.getWorkLogsStore().on('beforeload', function (store, options) {
			var data = me.getWorkLogsList().down('form').getValues();
			var jsonData = Ext.JSON.encode(data);
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	refresh : function(button) {
		var me = this;
		
		me.getWorkLogsStore().load();
	},
	loadEmp : function() {
		var me = this;
		me.getDictManagerAuthorityEmpStore().on('beforeload', function (store, options) {
	        var new_params = { manager_code: Ext.util.Cookies.get('empSn') };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictManagerAuthorityEmpStore().load();
	},
	loadData : function(grid, record) {
		var me = this;
 		var currDate = Ext.Date.format(new Date(), 'Y-m-d');
		var recordDate = record.get('create_time').substr(0,10);
		var empCode = record.get('emp_code');
		
		var agencystore=me.getAgencyFilterDataStore();
		agencystore.clearFilter();
		agencystore.filter('code_ref', record.raw[1]);
		me.view.down('selector[name=agency_name]').store = agencystore;
		me.cascadeContact();
		
		me.view.saveOrUpdate = '1';
		if(currDate != recordDate || empCode!=Ext.util.Cookies.get('empSn'))
			me.view.down('button[action=save]').setDisabled(true);
		else
			me.view.down('button[action=save]').setDisabled(false);

		me.view.down('form').loadRecord(record);
		me.view.show();
			
	},
	getRecord : function(grid, record) {
		var me = this;
		var currDate = Ext.Date.format(new Date(), 'Y-m-d');
		var recordDate = record.get('create_time').substr(0,10);
		var empCode = record.get('emp_code');
		me.getWorkLogsList().down('button[action=del]').setDisabled(empCode!=Ext.util.Cookies.get('empSn')||currDate != recordDate);

	},
	update : function(button) {
		var me = this,record = me.getWorkLogsList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		
		var currDate = Ext.Date.format(new Date(), 'Y-m-d');
		var recordDate = record.get('create_time').substr(0,10);

		var agencystore=me.getAgencyFilterDataStore();
		agencystore.clearFilter();
		agencystore.filter('code_ref', record.raw[1]);
		me.view.down('selector[name=agency_name]').store = agencystore;
		me.cascadeContact();
		
		me.view.saveOrUpdate = '1';
		if(currDate != recordDate || empCode!=Ext.util.Cookies.get('empSn'))
			me.view.down('button[action=save]').setDisabled(true);
		else
			me.view.down('button[action=save]').setDisabled(false);
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	save : function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		delete data['name'];
		delete data['agency_name'];
		delete data['cont_name'];
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'workLogs/updateLog.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getWorkLogsStore().load();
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
	del : function(button) {
		var me = this,record = me.getWorkLogsList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'workLogs/deleteLog.action',
				params : {id : record.get('id')},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getWorkLogsStore().load();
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
	cascadeContact : function(button) {
		var me=this;
		var empcode=me.view.down('hidden[name=emp_code]').getValue();
		var agencyid=me.view.down('selector[name=agency_name]').hiddenEl.getValue();
		
		var contactsstore=me.getContactsFilterDataStore();
		contactsstore.clearFilter();
		contactsstore.filter([
	          {property:'code_ref', value : empcode},
	          {property:'id_ref', value : agencyid}
	      ]);
		var selector = me.view.down('selector[name=cont_name]');
		selector.store = contactsstore;
		selector.hiddenEl.setValue('');
		selector.setValue('');
	}
});