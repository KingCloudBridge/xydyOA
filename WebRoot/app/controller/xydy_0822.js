/**
 * 医院发货汇总controller
 * 
 * @author Pumbaa
 * @2016年3月7日09:34:20
 */
Ext.define('XYDYOA.controller.xydy_0822', {
	extend : 'Ext.app.Controller',
	views : ['cassette.YhCassetteHospShipLogList'],
	stores : ['YhCassetteHospShipLogList'],
	models : ['YhCassetteHospShipLogList'],
	requires : [ 'XYDYOA.store.AgencyData' ],
	refs : [{
		ref : "yhCassetteHospShipLogList",
		selector : "yhcassettehospshiploglist"
	}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('yhcassettehospshiploglist'));
		
		me.getYhCassetteHospShipLogList().down('button[action=search]').on('click',me.search,me);
		me.getYhCassetteHospShipLogList().down('button[action=reset]').on('click',me.reset,me);
		me.getYhCassetteHospShipLogList().down('button[action=exportt]').on('click',me.exportt,me);
		me.getYhCassetteHospShipLogList().on('itemdblclick',me.queryHosp,me);
		
		this.control({});
		
		var store = me.getYhCassetteHospShipLogListStore();
		store.on('beforeload', function(store, options) {
			var conditions = me.getYhCassetteHospShipLogList().down('form[name=searchform]').getValues();
			delete conditions['hosp_code_ref'];
			var json = Ext.JSON.encode(conditions);
			var new_params = {
					jsonString : json
			};
			Ext.apply(store.proxy.extraParams, new_params);
		});
	},
	search : function(button) {
		var me = this;
		
		me.getYhCassetteHospShipLogListStore().currentPage=1;
		me.getYhCassetteHospShipLogListStore().load();
	},
	reset : function(button) {
		var me = this;
		
		me.getYhCassetteHospShipLogList().down('form').form.reset();
	},
	exportt : function(button) {
		var me = this;
		
		if(me.getYhCassetteHospShipLogListStore().totalCount == 0)
			return;
		
		var conditions = me.getYhCassetteHospShipLogList().down('form[name=searchform]').getValues();
//		delete conditions['hosp_code_ref'];
		var json = Ext.JSON.encode(conditions);
		var fileTitle = encodeURI(encodeURI('药盒发货记录'));
		
		var url = "cassette/exportExcelHospShipLogAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
	},
	queryHosp:function(grid,record){
		var me = this;
		record = me.getYhCassetteHospShipLogList().getSelectionModel().getLastSelected();
		var data = record.data.hosp_code;
		var rawData = record.data.hosp_code_ref;
		me.getYhCassetteHospShipLogList().down('selector[name=hosp_code_ref]').setRawValue(rawData);
		me.getYhCassetteHospShipLogList().down('selector[name=hosp_code_ref]').hiddenEl.setValue(data);
		me.getYhCassetteHospShipLogListStore().currentPage=1;
		me.getYhCassetteHospShipLogListStore().load();
	}
});