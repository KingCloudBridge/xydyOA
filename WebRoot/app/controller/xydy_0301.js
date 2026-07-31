Ext.define('XYDYOA.controller.xydy_0301', {
	extend : 'Ext.app.Controller',
	views : [ 'market.MarketAgencyAuthList', 'market.EditMarketAgencyAuth' ,'market.MarketImageWindow'],
	stores : [ 'MarketAgencyAuth' ],
	models : [ 'MarketAgencyAuth' ],
	requires : [ 'XYDYOA.store.EmployeeData' ],
	refs : [ {
		ref : "marketAgencyAuthList",
		selector : "marketagencyauthlist"
	},{
		ref : "marketImageWindow",
		selector : "marketimagewindow"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('marketagencyauthlist'));

		me.view = Ext.widget('editmarketagencyauth');
		me.view.down('button[action=save]').on('click', me.saveMarketAgencyAuth, me);
		
		me.imgwin = Ext.widget('marketimagewindow');
		
		me.getMarketAgencyAuthList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getMarketAgencyAuthList().down('button[action=addAgencyAuth]').on('click',me.addMarketAgencyAuth,me);
		me.getMarketAgencyAuthList().down('button[action=showAuthAttachment]').on('click',me.showAuthAttachment,me);
		me.getMarketAgencyAuthList().down('button[action=updateAgencyAuth]').on('click',me.updateAgencyAuth,me);
		me.getMarketAgencyAuthList().down('button[action=delAgencyAuth]').on('click',me.delAgencyAuth,me);
		me.getMarketAgencyAuthList().down('button[action=query]').on('click',me.query,me);
		me.getMarketAgencyAuthList().down('button[action=reset]').on('click',me.reset,me);


		me.getMarketAgencyAuthList().on('itemdblclick',me.updateAgencyAuth,me);
		me.imgwin.on('close',me.imgwinClosing,me);
		
		this.control({});
		me.getMarketAgencyAuthStore().on('beforeload', function (store, options) {
			agency_code = me.getMarketAgencyAuthList().down('selector[name=agency_name]').hiddenEl.getValue();
			prj_code = me.getMarketAgencyAuthList().down('selector[name=prj_name]').hiddenEl.getValue();
			sign_bdate = me.getMarketAgencyAuthList().down('datefield[name=sign_bdate]').getRawValue();
			sign_edate = me.getMarketAgencyAuthList().down('datefield[name=sign_edate]').getRawValue();
	        var new_params = {agency_code: agency_code,prj_code:prj_code,sign_bdate:sign_bdate,sign_edate:sign_edate};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	refresh:function(button){
		var me = this;
		me.getMarketAgencyAuthList().down('selector[name=agency_name]').setValue('');
		me.getMarketAgencyAuthList().down('selector[name=prj_name]').setValue('');
		me.getMarketAgencyAuthList().down('selector[name=agency_name]').hiddenEl.setValue('');
		me.getMarketAgencyAuthList().down('selector[name=prj_name]').hiddenEl.setValue('');
		me.getMarketAgencyAuthList().down('datefield[name=sign_bdate]').setRawValue('');
		me.getMarketAgencyAuthList().down('datefield[name=sign_edate]').setRawValue('');
		me.getMarketAgencyAuthStore().load();
	},
	addMarketAgencyAuth:function(button){
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.findField('agency_name').setReadOnly(false);
		me.view.down('form').form.findField('prj_name').setReadOnly(false);
		me.view.down('form').form.reset();
		me.view.show();
	},
	saveMarketAgencyAuth: function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();	
		delete data['agency_name'];
		delete data['prj_name'];
		delete data['sign_emp_name'];
		delete data['request_emp_name'];
		var jsonData = Ext.JSON.encode(data);		
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'market/updateAgencyAuthAction.action':'market/saveAgencyAuthAction.action',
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
				me.getMarketAgencyAuthStore().load();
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
	updateAgencyAuth : function(button) {
		var me = this;
		var record = me.getMarketAgencyAuthList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('form').form.findField('agency_name').setReadOnly(true);
		me.view.down('form').form.findField('prj_name').setReadOnly(true);
		me.view.show();
	},
	delAgencyAuth : function(button) {
		var me = this,record = me.getMarketAgencyAuthList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'market/delAgencyAuthAction.action',
				params : {agency_code : record.get('agency_code'),prj_code:record.get('prj_code')},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMarketAgencyAuthStore().load();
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
	showAuthAttachment : function(button) {
		var me = this;
		var record = me.getMarketAgencyAuthList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要查看的数据！');
			return;
		}
		var requestConfig = {
			url : 'market/downloadAgencyAuthImgAction.action',
			params : {
				agency_code : record.get('agency_code'),
				prj_code : record.get('prj_code')
			},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {
					if(response.responseText.trim()!="")
					{
						var res=Ext.JSON.decode(response.responseText.trim());
						me.imgwin.down('image').setSrc(res.url);
						me.imgwin.show();
					}
					else
						Ext.Msg.alert('提示','没有保存图片！');
				}
				if (success == false) {
					Ext.Msg.alert('提示','图片查询出错！');
				}
			}
		}
		Ext.Ajax.request(requestConfig);
	},
	imgwinClosing : function() {
		var me = this;
		var image = me.getMarketImageWindow().down('image');
		var requestConfig = {
			url : 'market/deleteTempImgAction.action',
			params : {
				codes : image.src
			},
			method : 'POST',
			callback : function(options, success, response) {
				if (success == true) {}
				if (success == false) {}
			}
		}
		Ext.Ajax.request(requestConfig);
	},
	query : function(button) {
		
		var me = this;
		me.getMarketAgencyAuthStore().currentPage=1;
		me.getMarketAgencyAuthStore().load();
	},
	reset : function(button) {
		var me = this;
		
		me.getMarketAgencyAuthList().down('selector[name=agency_name]').setValue('');
		me.getMarketAgencyAuthList().down('selector[name=prj_name]').setValue('');
		me.getMarketAgencyAuthList().down('selector[name=agency_name]').hiddenEl.setValue('');
		me.getMarketAgencyAuthList().down('selector[name=prj_name]').hiddenEl.setValue('');
		me.getMarketAgencyAuthList().down('datefield[name=sign_bdate]').setRawValue('');
		me.getMarketAgencyAuthList().down('datefield[name=sign_edate]').setRawValue('');
	}
});