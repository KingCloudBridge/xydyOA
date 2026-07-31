/**
 * 库存管理
 */
Ext.define('XYDYOA.controller.xydy_0108', {
	extend : 'Ext.app.Controller',
	views : ['material.StockList','material.EditStock'],
	stores : ['MStock'],
	models : ['MStock'],
	refs : [{
				ref : "stockList",
				selector : "stocklist"
			  },{
				ref : "editStock",
				selector : "editstock"
			  }],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('stocklist'));
		me.editwin = Ext.widget('editstock');
		//刷新按钮带条件
		me.getStockList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getStockList().down('button[action=addStock]').on('click',me.addStock,me);
		me.getStockList().down('button[action=updateStock]').on('click',me.updateStock,me);
		me.getStockList().down('button[action=delStock]').on('click',me.delStock,me);
		me.getStockList().on('itemdblclick',me.loadStockRecordForm,me);
		me.editwin.down('button[action=save]').on('click',me.saveStock,me);
		this.control({});
	},
	refresh : function(button) {
		var me=this;
		var submitValue = me.getStockList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getMStockStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getMStockStore().load();
	},
	loadStockRecordForm : function(grid, record) {
		var me = this;
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(record);
		me.editwin.show();
	},
	addStock : function(button) {
		var me = this;
		me.editwin.saveOrUpdate = '0';
		me.editwin.down('form').form.reset();
		me.editwin.show();
	},
	updateStock : function(button) {
		var me = this;
		var record = me.getStockList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(record);
		me.editwin.show();
	},
	saveStock : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'material/updateStock.action':'material/saveStock.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMStockStore().load();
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
	delStock : function(button) {
		var me = this;
		var record = me.getStockList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'material/delStock.action',
				params : {stockId : record.get('stock_id')},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getMStockStore().load();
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