Ext.define('XYDYOA.controller.xydy_0601', {
	extend: 'Ext.app.Controller',
	views: ['medicine.YhPartinfoList','medicine.EditYhPartinfo'],
	stores: ['DictYhPartinfo'],
	models: ['DictYhPartinfo'],
	refs: [{
		ref: "yhPartinfoList",
		selector: "yhpartinfolist"
	}],
	init:function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('yhpartinfolist'));
		me.view = Ext.widget('edityhpartinfo');
		me.getYhPartinfoList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhPartinfoList().down('button[action=add]').on('click',me.addyh,me);
		me.getYhPartinfoList().down('button[action=update]').on('click',me.updateyh,me,me);
		me.getYhPartinfoList().down('button[action=delete]').on('click',me.delyh,me);
		me.getYhPartinfoList().on('itemdblclick',me.loadview,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		this.control({
		
		})
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.getDictYhPartinfoStore().load();
	},
	//添加
	addyh: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加药盒零件信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('textfield[name=part_code]').setReadOnly(false);
		me.view.down('textfield[name=part_code]').setFieldStyle('color:black;background:white;');
		me.view.show();
	},
	//修改
	updateyh: function(button){ 
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药盒零件信息</span>');
		record = me.getYhPartinfoList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要修改的数据！');
					return;
				}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('textfield[name=part_code]').setReadOnly(true);
		me.view.down('textfield[name=part_code]').setFieldStyle('color:black;background:transparent;');
		me.view.show();
	},
	//双击打开
	loadview: function(grid,record){
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药盒零件信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('textfield[name=part_code]').setReadOnly(true);
		me.view.down('textfield[name=part_code]').setFieldStyle('color:black;background:transparent;');
		me.view.show();
	},
	//保存
	save: function(button) {
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url : (win.saveOrUpdate=='1')?'medicine/updateDictyhpartinfoAction.action':'medicine/saveDictyhpartinfoAction.action',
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
				me.getDictYhPartinfoStore().load();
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
	//删除
	delyh: function(button) {		
		var me = this,records = me.getYhPartinfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的零件(编号:'+records[0].get('part_code')+')(名称：'+records[0].get('part_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'medicine/delDictyhpartinfoAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						me.getDictYhPartinfoStore().load();
						me.getDictYhPartinfoStore().remove(records);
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
})