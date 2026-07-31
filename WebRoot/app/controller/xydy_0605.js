Ext.define('XYDYOA.controller.xydy_0605', {
	extend: 'Ext.app.Controller',
	views: ['medicine.DictYhHospAtfCasInfoList','medicine.EditDictYhHospAtfCasInfo','medicine.YhHospitalList'],
	stores: ['DictYhHospAtfCasInfo','YhHospital'],
	models: ['DictYhHospAtfCasInfo','Public'],
	requires: [
               'XYDYOA.store.AgencyData'
           ],
	refs: [{
		ref: "dictYhHospAtfCasInfoList",
		selector: "dictyhhospatfcasinfolist"
	},{
		ref: "yhHospitalList",
		selector: "yhhospitallist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictyhhospatfcasinfolist'));
		currModulePage.add(Ext.widget('yhhospitallist'));
		me.view = Ext.widget('editdictyhhospatfcasinfo');
		
		me.getDictYhHospAtfCasInfoList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictYhHospAtfCasInfoList().down('button[action=add]').on('click',me.add,me);
		me.getDictYhHospAtfCasInfoList().down('button[action=update]').on('click',me.update,me);
		me.getDictYhHospAtfCasInfoList().down('button[action=del]').on('click',me.del,me);
		me.getDictYhHospAtfCasInfoList().on('itemdblclick',me.loadview,me);
		
		me.getYhHospitalList().down('button[action=refresh]').on('click',me.yhrefresh,me);
		me.getYhHospitalList().down('button[action=query]').on('click',me.yhquery,me);
		me.getYhHospitalList().down('button[action=reset]').on('click',me.yhreset,me);
		me.getYhHospitalList().on('itemclick',me.loadyhinfo,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('numberfield[name=machine_cas_qty]').on('change',me.changQty,me);
		me.view.down('numberfield[name=his_pay_cas_qty]').on('change',me.changePay,me);
		me.view.down('numberfield[name=his_real_cas_qty]').on('change',me.changeReal,me);
		this.control({});
	},
	//刷新
	refresh: function(button) {
		var me = this;
		me.getDictYhHospAtfCasInfoStore().load();
	},
	//左边视图刷新
	yhrefresh: function(button) {
		var me = this;
		me.getYhHospitalStore().load();
		me.getDictYhHospAtfCasInfoStore().removeAll();
	},
	//查询医疗机构
	yhquery: function(button) {
		var me = this;
		var agency_code = me.getYhHospitalList().down('selector[name=agency_name]').hiddenEl.getValue();
		var agency_list = {"agency_code":agency_code};
		me.getYhHospitalStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(agency_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhHospitalStore().loadPage(1);
	},
	//重置
	yhreset: function(button) {
		var me = this;
		me.getYhHospitalList().down('selector[name=agency_name]').reset();
		me.getYhHospitalList().down('selector[name=agency_name]').hiddenEl.reset();
	},
	//添加
	add: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加药盒信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('selector[name=hosp_name]').setReadOnly(false);
		me.view.down('selector[name=hosp_name]').setFieldStyle('color:black;background:white;');
		me.view.down('combo[name=cas_code]').setReadOnly(false);
		me.view.down('combo[name=cas_code]').setFieldStyle('color:black;background:white;');
		me.view.show();
	},
	//修改
	update: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药盒信息</span>');
		record = me.getDictYhHospAtfCasInfoList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrupdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('selector[name=hosp_name]').setReadOnly(true);
		me.view.down('selector[name=hosp_name]').setFieldStyle('color:black;background:transparent;');
		me.view.down('combo[name=cas_code]').setReadOnly(true);
		me.view.down('combo[name=cas_code]').setFieldStyle('color:black;background:transparent;');
		me.changQty();
		me.view.show();
	},
	//双击打开
	loadview: function(grid,record) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药盒信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('selector[name=hosp_name]').setReadOnly(true);
		me.view.down('selector[name=hosp_name]').setFieldStyle('color:black;background:transparent;');
		me.view.down('combo[name=cas_code]').setReadOnly(true);
		me.view.down('combo[name=cas_code]').setFieldStyle('color:black;background:transparent;');
		me.changQty();
		me.view.show();
	},
	//击事件
	loadyhinfo: function(grid,record) {
		var me = this;
		var yhhosp_list = {"code":record.get('code')};
		me.getDictYhHospAtfCasInfoStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(yhhosp_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getDictYhHospAtfCasInfoStore().loadPage(1);
	},
	//保存
	save: function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		delete data['hosp_name'];
		delete data['remain_cas_qty'];
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
		url: (win.saveOrUpdate=='1')?'medicine/updateyhhospatfcasinfoAction.action':'medicine/saveyhhospatfcasinfoAction.action',
			params: {
				jsonString : jsonData
			},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictYhHospAtfCasInfoStore().load();
				me.getYhHospitalStore().load();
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
		})
	},
	//删除
	del: function(button) {
		var me = this, records=me.getDictYhHospAtfCasInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		delete data['hosp_name'];
		delete data['remain_cas_qty'];
		delete data['cas_name'];
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的(设备型号：'+records[0].get('cas_code')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'medicine/delyhhospatfcasinfoAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getDictYhHospAtfCasInfoStore().remove(records);
						me.getYhHospitalStore().load();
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
	changQty:function(){
		var me = this;
		var machine_cas_qty = parseInt(me.view.down('numberfield[name=machine_cas_qty]').getValue());
		var real_cas_qty = parseInt(me.view.down('textfield[name=real_cas_qty]').getValue());
		var remain = machine_cas_qty - real_cas_qty;
		me.view.down('textfield[name=remain_cas_qty]').setValue(remain); 
	},
	changePay:function( me,newValue, oldValue,eOpts ){
		var me = this,records=me.getDictYhHospAtfCasInfoList().getSelectionModel().getSelection();
		var data = records[0].data;
//		var pay_cas_qty = parseInt(data.pay_cas_qty);
		var pay_cas_qty = parseInt(me.view.down('textfield[name=pay_cas_qty]').getValue());
		var his_pay_cas_qty = parseInt(data.his_pay_cas_qty);
		var change = newValue - oldValue;
		var pay = pay_cas_qty + change;
		
		var remain_cas_qty = parseInt(me.view.down('textfield[name=remain_cas_qty]').getValue());
		var casQty = remain_cas_qty  + change;
		
		if (!isNaN(pay)){
			me.view.down('textfield[name=pay_cas_qty]').setValue(pay);	
			me.view.down('textfield[name=remain_cas_qty]').setValue(casQty);	
		}
	},
	changeReal:function( me,newValue, oldValue,eOpts ){
		var me = this,records=me.getDictYhHospAtfCasInfoList().getSelectionModel().getSelection();
		var data = records[0].data;
		var machine_cas_qty = parseInt(me.view.down('numberfield[name=machine_cas_qty]').getValue());
		var real_cas_qty = parseInt(data.real_cas_qty);
		var his_real_cas_qty = parseInt(data.his_real_cas_qty);
		var remain = machine_cas_qty - real_cas_qty;
		var change = newValue - his_real_cas_qty;
		var real = real_cas_qty + change;
		var remain = machine_cas_qty - real;
		if (!isNaN(real)){
			me.view.down('textfield[name=real_cas_qty]').setValue(real);
			me.view.down('textfield[name=remain_cas_qty]').setValue(remain);
		}
	}
})