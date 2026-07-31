Ext.define('XYDYOA.controller.xydy_0205', {
	extend : 'Ext.app.Controller',
	views : [ 'approve.GetHisTask' ],
	stores : [ 'ApproveGetHisTask' ],
	models : [ 'ApproveGetHisTask' ],
	refs : [ {
		ref : "getHisTask",
		selector : "gethistask"
	} ],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('gethistask'), me.view);
		me.getGetHisTask().down('button[action=refresh]').on('click',
				me.refresh, me);

		this.control( {});
		me.getApproveGetHisTaskStore().on('beforeload',
				function(store, options) {// 运行store前加载用户的职位
					var new_params = {
						userId : Ext.util.Cookies.get('empSn')
					};
					Ext.apply(store.proxy.extraParams, new_params);
				});
		me.getApproveGetHisTaskStore().on('load',
				function(store, records, successful, options) {
					if (records.length == 0) {
						Ext.Msg.alert("提示信息", "没有符合条件的数据!");
					}
					if (successful == false) {
						Ext.Msg.alert("提示信息", "数据查询错误!");
					}
				});
	},
	refresh : function(button) {
		var me = this;
		me.getApproveGetHisTaskStore().load();
	}
});