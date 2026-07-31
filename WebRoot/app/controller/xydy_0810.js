Ext.define('XYDYOA.controller.xydy_0810', {
	extend: 'Ext.app.Controller',
	views: ['cassette.HospMachineDetailsForm','cassette.HospSendCassetteList','cassette.HospCassetteDetails'],
	stores: ['HospMachineDetails','HospSendCassette','HospCassetteDetails'],
	models: ['HospMachineDetails','HospSendCassette','HospCassetteDetails'],

//	views: ['cassette.HospSendCassetteList'],
//	stores: ['HospSendCassette',],
//	models: ['HospSendCassette',],
//	
//	views: ['cassette.HospCassetteDetails'],
//	stores: ['HospCassetteDetails'],
//	models: ['HospCassetteDetails'],
//	
//	views: ['cassette.HospMachineDetailsForm','cassette.HospCassetteDetails'],
//	stores: ['HospMachineDetails','HospCassetteDetails'],
//	models: ['HospMachineDetails','HospCassetteDetails'],
	refs: [
	       {
		ref: "HospMachineDetailsForm",
		selector: "hospmachinedetailsform"
	}
	       ,
	       {
		ref: "HospCassetteDetails",
		selector: "hospcassettedetails"
	}
	       ,
	       {
		ref: "HospSendCassetteList",
		selector: "hospsendcassettelist"
	}
	],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('hospmachinedetailsform'),Ext.widget('hospcassettedetails'),Ext.widget('hospsendcassettelist'));
		me.getHospMachineDetailsForm().down('button[action=queryMachine]').on('click',me.queryMachine,me);
		me.getHospSendCassetteList().down('button[action=query]').on('click',me.query,me);
		this.control({});
	},
	queryMachine : function(button){
		var me=this;
		me.getHospMachineDetailsStore().on('beforeload', function () {
			var new_params = {hosp_code:'1'};
	        Ext.apply(me.getHospMachineDetailsStore().proxy.extraParams, new_params);
		});
		me.getHospMachineDetailsStore().load(function(records, operation, success) {
			var a = records[0].get('agency_name');
			var b = records[0].get('machine_desc');
			me.getHospMachineDetailsForm().down('displayfield[name=agency_name]').setValue(a);
			me.getHospMachineDetailsForm().down('displayfield[name=machine_desc]').setValue(b);
		});
	},
	query : function(button){
		var me=this;
		var submitValue = me.getHospSendCassetteList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		
		me.getHospSendCassetteStore().on('beforeload', function (store, options) {
			var date_start = me.getHospSendCassetteList().down('datefield[name=date_start]').getValue();
			var date_end = me.getHospSendCassetteList().down('datefield[name=date_end]').getValue();
			var new_params = {
					date_start : date_start,
					date_end: date_end
			};
			Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getHospSendCassetteStore().load();
	}
})