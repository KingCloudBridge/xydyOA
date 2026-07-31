/**
 * 代理协议信息字典controller
 * @author Pumbaa
 * 2015-5-18 14:09:48
 */
Ext.define('XYDYOA.controller.xydy_0506', {
	extend : 'Ext.app.Controller',
	views : ['dict.DictAgreementList','dict.EditDictAgreement','dict.DictImageWindow'],
	stores : ['DictAgreement'],
	models : ['DictAgreement'],
	refs : [{
		ref : "dictAgreementList",
		selector : "dictagreementlist"
	},{
		ref : "editDictAgreement",
		selector : "editdictagreement"
	},{
		ref : "dictImageWindow",
		selector : "dictimagewindow"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('dictagreementlist'));
		me.view = Ext.widget('editdictagreement');
		me.imgwin = Ext.widget('dictimagewindow');
		
		me.getDictAgreementList().on('itemdblclick',me.loadDictAgreementForm,me);
		me.getDictAgreementList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictAgreementList().down('button[action=addAgreement]').on('click',me.addDictAgreement,me);
		me.getDictAgreementList().down('button[action=updateAgreement]').on('click',me.updateDictAgreement,me);
		me.getDictAgreementList().down('button[action=delAgreement]').on('click',me.delDictAgreement,me);
		me.getDictAgreementList().down('button[action=showImg]').on('click',me.showImg,me);
		me.view.down('button[action=save]').on('click',me.saveDictAgreement,me);
		me.imgwin.on('close',me.imgwinClosing,me);
		this.control({});
	},
	refresh : function(button) {
		var me = this;
		me.getDictAgreementStore().currentPage=1;
		me.getDictAgreementStore().load();
	},
	loadDictAgreementForm : function(grid, record) {
		var me = this;
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	addDictAgreement : function(button) {
		var me = this;
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.show();
	},
	updateDictAgreement : function(button) {
		var me = this;
		var record = me.getDictAgreementList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	saveDictAgreement : function(button) {
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		delete data['agree_agency_name'];
		delete data['sign_emp_name'];
		delete data['prj_code_name'];
        delete data['contact_code1_name'];
        delete data['contact_code2_name'];
	
		var jsonData = Ext.JSON.encode(data);
		console.log(jsonData);
		
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateAgreementAction.action':'zd/saveAgreementAction.action',
			params : {
				jsonString : jsonData
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictAgreementStore().load();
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
	delDictAgreement : function(button) {
		var me = this,records = me.getDictAgreementList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var agree_codes = '';
			for (var i = 0; i < records.length; i++) {
				agree_codes = agree_codes + records[i].get('agree_code') + ',';
			}
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delAgreementAction.action',
				params : {codes : agree_codes},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictAgreementStore().load();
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
	showImg : function(button) {
		var me = this;
		var record = me.getDictAgreementList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要查看的数据！');
			return;
		}
		var requestConfig = {
			url : 'zd/downloadAgreementImgAction.action',
			params : {
				codes : record.get('agree_code')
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
		var image = me.imgwin.down('image');
		var requestConfig = {
			url : 'zd/deleteTempImgAction.action',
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
	}
});