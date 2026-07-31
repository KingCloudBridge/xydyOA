Ext.define('XYDYOA.controller.xydy_0821',{
	extend: 'Ext.app.Controller',
	views: ['cassette.YhCasInventoryQuery','cassette.YhCasInventoryQueryDetail','cassette.YhCasInventoryQueryAC'
			,'cassette.YhCasInventoryQueryForm'],
	stores: ['YhCasInventoryQuery','YhCasInventoryQueryDetail'],
	models: ['YhCasInventoryQuery','YhCasInventoryQueryDetail'],
	refs: [{
		ref: "yhCasInventoryQuery",
		selector: "yhcasinventoryquery"
	},{
		ref: "yhCasInventoryQueryAC",
		selector: "yhcasinventoryqueryac"
	},{
		ref: "yhCasInventoryQueryDetail",
		selector: "yhcasinventoryquerydetail"
	},{
		ref: "yhCasInventoryQueryForm",
		selector: "yhcasinventoryqueryform"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('yhcasinventoryquery'));
		me.view = Ext.widget('yhcasinventoryqueryac');
		
		me.getYhCasInventoryQuery().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhCasInventoryQuery().down('button[action=query]').on('click',me.query,me);
		me.getYhCasInventoryQuery().down('button[action=reset]').on('click',me.reset,me);
		me.getYhCasInventoryQuery().down('button[action=showdetail]').on('click',me.showdetail,me);
		me.getYhCasInventoryQuery().down('button[action=printQuery]').on('click',me.printQuery,me);
		me.getYhCasInventoryQuery().down('button[action=output]').on('click',me.outPutToExcel,me);
		me.getYhCasInventoryQuery().on('itemdblclick',me.loaddetail,me);
		
//		me.getYhCasInventoryQueryForm().down('button[action=printDetail]').on('click',me.printDetail,me);
//		me.getYhCasInventoryQueryForm().down('button[action=output]').on('click',me.outPutToExcel,me);
		
		
		
		me.getYhCasInventoryQueryStore().on('beforeload',function(store,options){
			var cass_list = {cas_id:'',cas_code:'',vane:'',store_type:''};
			var new_params = { jsonString : Ext.JSON.encode(cass_list)};
			Ext.apply(store.proxy.extraParams, new_params);
		})
		me.getYhCasInventoryQueryStore().load();
	},
	refresh: function(button) {
		var me = this;
		var cas_id = '';
		var cas_code = '';
		var vane = '';
		var store_type = '';
		me.getYhCasInventoryQueryStore().on('beforeload',function(store,options){
			var cass_list = {cas_id:cas_id,cas_code:cas_code,vane:vane,store_type:store_type};
			var new_params = { jsonString : Ext.JSON.encode(cass_list)};
			Ext.apply(store.proxy.extraParams, new_params);
		})
		me.getYhCasInventoryQueryStore().load();
	},
	reset: function(button) {
		var me = this;
		me.getYhCasInventoryQuery().down('textfield[name=cas_id]').reset();
		me.getYhCasInventoryQuery().down('combo[name=cas_code]').reset();
		me.getYhCasInventoryQuery().down('combo[name=vane]').reset();
		me.getYhCasInventoryQuery().down('combo[name=store_type]').reset();
	},
	query: function(button) {
		var me = this;
		var cas_id = me.getYhCasInventoryQuery().down('textfield[name=cas_id]').getValue();
		var cas_code = me.getYhCasInventoryQuery().down('combo[name=cas_code]').getValue();
		var vane = me.getYhCasInventoryQuery().down('combo[name=vane]').getValue();
		var store_type = me.getYhCasInventoryQuery().down('combo[name=store_type]').getValue();
		me.getYhCasInventoryQueryStore().on('beforeload',function(store,options){
				var cass_list = {"cas_id":cas_id,"cas_code":cas_code,"vane":vane,"store_type":store_type};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
		me.getYhCasInventoryQueryStore().load();
	},
	showdetail: function() {
		var me = this;
		record = me.getYhCasInventoryQuery().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要查看的药盒');
			return;
		}
		me.loaddetailstore(record);
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	loaddetail: function(grid,record) {
		var me = this;
		me.loaddetailstore(record);
		me.view.down('form').loadRecord(record);
		me.view.show();
	},
	loaddetailstore: function(record) {
		var me = this;
		var cas_id = record.get('cas_id');
		var cas_name = record.get('cassette_name');
		var cas_code='';
		if(cas_name=='蓝色药盒'){
			cas_code='L';
		}
		if(cas_name=='棕色药盒'){
			cas_code='Z';
		}
		alert(record);
		var cass_list = {"cas_id":cas_id,
						 "cas_code":cas_code
						};
		me.getYhCasInventoryQueryDetailStore().on('beforeload',function(store,options) {
			var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhCasInventoryQueryDetailStore().load();
	},
	printDetail : function() {
		var me = this;
		var records = me.getYhCassetteShipInfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要打印的发货单！');
			return;
		}
		
		var param = {
			reportid : '080701',
			shipid : records[0].data['ship_id']
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	printQuery : function(){
		var me = this;
		var cas_code = me.getYhCasInventoryQuery().down('combo[name=cas_code]').getValue();
		var vane = me.getYhCasInventoryQuery().down('combo[name=vane]').getValue();
		var store_type = me.getYhCasInventoryQuery().down('combo[name=store_type]').getValue();
		if(Ext.isEmpty(cas_code)){
			cas_code='';
		}
		if(Ext.isEmpty(vane)){
			vane='';
		}
		if(Ext.isEmpty(store_type)){
			store_type='';
		}
		var param = {
			reportid : '082101',
			cas_code : cas_code,
			vane : vane,
			store_type:store_type
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	outPutToExcel : function(){
		var me = this;
		if(me.getYhCasInventoryQuery().totalCount == 0)
			return;
		var cas_code = me.getYhCasInventoryQuery().down('combo[name=cas_code]').getValue();
		var vane =  me.getYhCasInventoryQuery().down('combo[name=vane]').getValue();
		var store_type = me.getYhCasInventoryQuery().down('combo[name=store_type]').getValue();
		if (vane == null){
			vane = "";
		}
		if(Ext.isEmpty(store_type)){
			store_type='';
		}
		var conditions = {
				cas_code : '',
				vane : '',
				store_type : store_type
			};
		conditions.cas_code = cas_code;
		conditions.vane = vane;
		var json = Ext.JSON.encode(conditions);
		var fileTitle = encodeURI('0821');

		var url = "cassette/exportExcelCasInventoryAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
	}
})
