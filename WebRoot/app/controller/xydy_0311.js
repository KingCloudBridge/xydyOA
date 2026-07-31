Ext.define('XYDYOA.controller.xydy_0311', {
	extend : 'Ext.app.Controller',
	views : ['market.WorkLogsFeeList'],
	stores : ['WorkLogsFee','DictManagerAuthorityEmp','Public'],
	models : ['WorkLogsFee','DictManagerAuthorityEmp','Public','Common'],
	refs : [{
			 ref : "workLogsFeeList",
			 selector : "worklogsfeelist"
			}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('worklogsfeelist'));
		
		me.getWorkLogsFeeList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getWorkLogsFeeList().down('combo[name=empCode]').on('render', me.loadEmp,me);
		this.control({});
		
		me.getWorkLogsFeeStore().on('beforeload', function (store, options) {
			var data = me.getWorkLogsFeeList().down('form').getValues();
			var jsonData = Ext.JSON.encode(data);
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	},
	refresh : function(button) {
		var me = this;
		me.getWorkLogsFeeStore().load();
	},
	loadEmp : function() {
		var me = this;
		me.getDictManagerAuthorityEmpStore().on('beforeload', function (store, options) {
	        var new_params = { manager_code: Ext.util.Cookies.get('empSn') };
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getDictManagerAuthorityEmpStore().load();
	}
});