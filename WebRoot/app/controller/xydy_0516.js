Ext.define('XYDYOA.controller.xydy_0516',{
	extend: 'Ext.app.Controller',
	views : ['dict.DictAgencyEmployeeList','dict.DictAgencyEmployeeDetailList','dict.EditDictAgencyEmployee'],
	stores: ['DictAgencyEmployee','DictAgencyEmployeeDetail','Public','AgencyData','EmployeeData','DictCProvince','DictCCity'],
	models: ['DictAgencyEmployee','DictAgencyEmployeeDetail','DictCCity','Public'],
	requires: [
               'XYDYOA.store.AgencyData',
               'XYDYOA.store.EmployeeData',
               'XYDYOA.store.DictCProvince',
               'XYDYOA.store.DictCCity'
              ],
	refs: [{
			ref: "dictAgencyEmployeeList",
			selector: "dictagencyemployeelist"
		  },{
			ref: "dictAgencyEmployeeDetailList",
			selector: "dictagencyemployeedetaillist"
		  },{
			ref: "editDictAgencyEmployee",
			selector: "editdictagencyemployee"
		  }],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictagencyemployeelist'));
		currModulePage.add(Ext.widget('dictagencyemployeedetaillist'));
		me.view = Ext.widget('editdictagencyemployee')
		me.getDictAgencyEmployeeList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictAgencyEmployeeList().down('button[action=addEmp]').on('click',me.add,me);
		me.getDictAgencyEmployeeList().down('button[action=delEmp]').on('click',me.del,me);
		me.getDictAgencyEmployeeDetailList().down('button[action=reset]').on('click',me.reset,me);
		me.getDictAgencyEmployeeDetailList().down('button[action=refresh]').on('click',me.refreshAgency,me);
		me.getDictAgencyEmployeeDetailList().down('button[action=addAgency]').on('click',me.addAgency,me);
		me.getDictAgencyEmployeeDetailList().down('button[action=delAgency]').on('click',me.delAgency,me);
		//批量添加
		me.getDictAgencyEmployeeDetailList().down('button[action=batchAddAgency]').on('click',me.batchAddAgency,me);
		
		me.getDictAgencyEmployeeList().on('itemclick',me.loadAgency,me);

		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('checkbox[name=isAddAll]').on('change',me.switchAll,me);
		
		me.getDictAgencyEmployeeDetailList().down('combo[name=agency_province]').on('change',me.changeProvince,me);
		this.control({ });	
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.getDictAgencyEmployeeDetailStore().removeAll();
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name1]').hiddenEl.setValue('');
		me.getDictAgencyEmployeeDetailList().down('combo[name=agency_province]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('combo[name=agency_city]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('textfield[name=py_code]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name1]').setValue('');
		me.getDictAgencyEmployeeStore().load();
	},
	//添加
	add: function(button){
		var me = this;
		me.view.down('form').form.reset();
		//设置默认值
		me.getEditDictAgencyEmployee().down('selector[name=agency_name]').hiddenEl.setValue('00000000');
		me.getEditDictAgencyEmployee().down('selector[name=agency_name]').setValue('协宇东盈医疗科技(北京)有限公司');
		me.view.show();
	},
	//击打开医疗机构
	loadAgency: function(frid, record){
		var me = this;
		//打开医疗机构
		var emp_code = {"emp_code":record.get('emp_code')};
		//me.getDictAgencyEmployeeDetailStore().loadPage(1);
		me.getDictAgencyEmployeeDetailStore().on('beforeload', function (store, options) {
	        var new_params = { jsonString : Ext.JSON.encode(emp_code)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictAgencyEmployeeDetailStore().loadPage(1);
	},
	//删除
	del: function(button){
		var me = this,record = me.getDictAgencyEmployeeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var length = me.getDictAgencyEmployeeDetailStore().data.length-1;
		
		if (Ext.Msg.confirm('提示', '确定你选择的员工:('+record[0].get('emp_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var emp_code = record[0].get('emp_code');
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delDictAgencyEmployeeAction.action',
				params : {codes : emp_code},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictAgencyEmployeeStore().load();
						me.getDictAgencyEmployeeDetailStore().removeAll();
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
	//保存
	save: function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var obj = {emp_code:'',agency_code:''};
		obj.emp_code = form.getValues().emp_code;
		if(win.down("checkbox[name=isAddAll]").value)
		{
			obj.agency_code = 'all';
		}
		else
		{
			obj.agency_code = form.getValues().agency_code;
		}
		var jsonData = Ext.JSON.encode(obj);
		form.getForm().submit({
			clientValidation : true,
			url : 'zd/saveDictAgencyEmployeeAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictAgencyEmployeeStore().load();
				me.getDictAgencyEmployeeDetailStore().removeAll();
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
	//刷新员工——医疗机构
	refreshAgency: function(button){
		var me = this;record = me.getDictAgencyEmployeeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择相关人员！');
			return;
		}
		var emp_code = record[0].get('emp_code');
		me.getDictAgencyEmployeeDetailList().down('hidden[name=emp_code]').setValue(emp_code);
		var submitValue = me.getDictAgencyEmployeeDetailList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getDictAgencyEmployeeDetailStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictAgencyEmployeeDetailStore().load();
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').hiddenEl.setValue('');
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').setValue('');
		
	},
	//省市级联
	changeProvince : function(combo, nv,ov, eOpts) {
		if (nv != ov) {
			var cityCombo = combo.up('form').getForm().findField('agency_city');
			cityCombo.clearValue();

			var cityStore = cityCombo.getStore();
			var proviceCode =combo.getValue();
			cityStore.on('load',function(store, operation, eOpts){
				store.filterBy(function(record) {
					return record.get('province_code') == proviceCode;
				});
			});
			cityStore.load();
		}
	},
	//重置表单数据
	reset:function(button){
		var me=this;
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name1]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name1]').hiddenEl.setValue('');
		me.getDictAgencyEmployeeDetailList().down('combo[name=agency_province]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('combo[name=agency_city]').setValue('');
		me.getDictAgencyEmployeeDetailList().down('textfield[name=py_code]').setValue('');
		me.getDictAgencyEmployeeDetailStore().load();
	},
	//添加员工——医疗机构
	addAgency: function(button){
		var me = this,record = me.getDictAgencyEmployeeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择员工，再添加医疗机构！');
			return;
		}
		var agency_code = me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').hiddenEl.getValue();
		if (Ext.isEmpty(agency_code)) {
			Ext.Msg.alert('提示','不选择医疗机构怎么添加呢？');
			return;
		}
		var emp_code = record[0].get('emp_code')
		var obj = {emp_code:'',agency_code:''};
		obj.emp_code = emp_code;
		obj.agency_code = agency_code;
		var jsonData = Ext.JSON.encode(obj);
		Ext.Ajax.request({
			url: 'zd/saveDictAgencyEmployeeDetailAction.action',
			params : {jsonString : jsonData},
			callback: function(option, success, response){
				if(success == true){
					me.getDictAgencyEmployeeDetailStore().load();
				}else{
				}
			}
		});
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').hiddenEl.setValue('');
		me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').setValue('');
	},
	//删除员工——医疗机构
	delAgency: function(button){
		var me = this,record = me.getDictAgencyEmployeeDetailList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = record[0].data;
		delete data['agency_name'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的医疗机构ID:('+record[0].get('agency_code')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delDictAgencyEmployeeDetailAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictAgencyEmployeeDetailStore().remove(record);
						me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').hiddenEl.setValue('');
						me.getDictAgencyEmployeeDetailList().down('selector[name=agency_name]').setValue('');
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
	
	//批量添加医疗机构
	batchAddAgency: function(button){
		var me = this,record = me.getDictAgencyEmployeeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请先选择员工，再添加医疗机构！');
			return;
		}
		var province_code = me.getDictAgencyEmployeeDetailList().down('multicombobox').getValue();
		if (Ext.isEmpty(province_code)) {
			Ext.Msg.alert('提示','请选择省份！');
			return;
		}
		var emp_code = record[0].get('emp_code')
		Ext.Ajax.request({
			url: 'zd/batchAddAgencyAction.action',
			params : {empCode : emp_code , provinceCode : Ext.JSON.encode(province_code)},
			callback: function(option, success, response){
				if(success == true){
					me.getDictAgencyEmployeeDetailStore().load();
				}else{
				}
			}
		});
	},
	switchAll: function(){
		var me = this;
		var chkbox = me.view.down('checkbox[name=isAddAll]');
		var selector = me.view.down('selector[name=agency_name]');
		if(chkbox.value)
		{
			selector.hiddenEl.setValue('');
			selector.setValue('');
			selector.setDisabled(true);
		}
		else
		{
			selector.setDisabled(false);
		}
	}
});