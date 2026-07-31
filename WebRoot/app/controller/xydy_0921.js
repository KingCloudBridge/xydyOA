Ext.define('XYDYOA.controller.xydy_0921',{
	extend: 'Ext.app.Controller',
	views: ['part.YhPartInventoryQuery','part.YhPartInventoryQueryDetail','part.YhPartInventoryQueryAC'
			,'part.YhPartInventoryQueryForm','part.EditYhPartInventoryQueryVoucherDetail','part.YhPartInOutCollectWin'],
	stores: ['YhPartInventoryQuery','YhPartInventoryQueryDetail','YhPartGGType','YhPartInventoryQueryVoucherDetail','YhPartInOutCollect'],
	models: ['YhPartInventoryQuery','YhPartInventoryQueryDetail','Public','YhPartVoucherDetailIn','YhPartInOutCollect'],
	requires : ['XYDYOA.store.YhpartinfoData'],
	refs: [{
		ref: "yhPartInventoryQuery",
		selector: "yhpartinventoryquery"
	},{
		ref: "yhPartInventoryQueryDetail",
		selector: "yhpartinventoryquerydetail"
	},{
		ref: "yhPartInventoryQueryForm",
		selector: "yhpartinventoryqueryform"
	},{
		ref: "editYhPartInventoryQueryVoucherDetail",
		selector: "edityhpartinventoryqueryvoucherdetail"
	},{
		ref: "yhPartInOutCollectWin",
		selector: "yhpartinoutcollectwin"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('yhpartinventoryquery'));
		me.view = Ext.widget('yhpartinventoryqueryac');
		me.voucherDetailView = Ext.widget('edityhpartinventoryqueryvoucherdetail');
		me.collectView =  Ext.widget('yhpartinoutcollectwin');
		
		me.getYhPartInventoryQuery().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhPartInventoryQuery().down('button[action=query]').on('click',me.query,me);
		me.getYhPartInventoryQuery().down('button[action=reset]').on('click',me.reset,me);
		me.getYhPartInventoryQuery().down('button[action=showdetail]').on('click',me.showdetail,me);
		me.getYhPartInventoryQuery().down('button[action=print]').on('click',me.print,me);
		me.getYhPartInventoryQuery().on('itemdblclick',me.loaddetail,me);
		me.getYhPartInventoryQuery().down('combo[name=part_code]').on('change',me.changemc,me);
		me.getYhPartInventoryQuery().view.on('beforerefresh',me.beforevrefresh,me);
		me.getYhPartInventoryQuery().view.on('refresh',me.vrefresh,me);
		me.getYhPartInventoryQuery().down('button[action=output]').on('click',me.excel,me);
		me.getYhPartInventoryQuery().down('button[action=collect]').on('click',me.collect,me);
		
		me.getYhPartInOutCollectWin().down('button[action=query]').on('click',me.queryCollect,me);
		me.getYhPartInOutCollectWin().down('button[action=print]').on('click',me.printCollect,me);
		me.getYhPartInOutCollectWin().down('button[action=output]').on('click',me.outPutExcel,me);
		
		me.getYhPartInventoryQueryForm().down('button[action=print]').on('click',me.printdetail,me);
		me.getYhPartInventoryQueryForm().down('button[action=refresh]').on('click',me.refreshdetail,me);
		me.getYhPartInventoryQueryForm().down('button[action=output]').on('click',me.detailexcel,me);
		me.getYhPartInventoryQueryForm().down('button[action=detail]').on('click',me.voucherDetail,me);
		me.getYhPartInventoryQueryDetail().on('itemdblclick',me.voucherDetail,me);
	},
	
	refresh: function(button) {
		var me = this;
		me.getYhPartInventoryQueryStore().load();
	},
	
	refreshdetail: function(button) {
		var me = this;
		me.getYhPartInventoryQueryDetailStore().load();
	},
	
	reset: function(button) {
		var me = this;
		me.getYhPartInventoryQuery().down('combo[name=part_code]').reset();
		me.getYhPartInventoryQuery().down('combo[name=part_spec]').reset();
		me.getYhPartInventoryQuery().down('combo[name=part_status]').reset();
		me.getYhPartInventoryQuery().down('combo[name=part_sort]').reset();
	},
	
	query: function(button) {
		var me = this;
		var part_code = me.getYhPartInventoryQuery().down('combo[name=part_code]').getValue();
		var part_spec = me.getYhPartInventoryQuery().down('combo[name=part_spec]').getValue();
		var part_status = me.getYhPartInventoryQuery().down('combo[name=part_status]').getValue();
		var part_sort = me.getYhPartInventoryQuery().down('combo[name=part_sort]').getValue();
		var part_info = '<root>';
		if (!Ext.isEmpty(part_code)) {
			part_info += '<part_code>'+part_code+'</part_code>';
		}
		if (!Ext.isEmpty(part_spec)) {
			part_info += '<part_spec>'+part_spec+'</part_spec>';
		}
		if (!Ext.isEmpty(part_status)) {
			part_info += '<part_status>'+part_status+'</part_status>';
		}
		if (!Ext.isEmpty(part_sort)) {
			part_info += '<part_sort>'+part_sort+'</part_sort>';
		}
		me.getYhPartInventoryQueryStore().on('beforeload',function(store,options){
				var cass_list = {"part_info":part_info};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
			 me.getYhPartInventoryQueryStore().loadPage(1);
	},
	
	showdetail: function() {
		var me = this;
		record = me.getYhPartInventoryQuery().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要查看的零件');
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
	
	changemc: function(combo, nv,ov, eOpts) {
		var me = this;
		var cityCombo = combo.up().down('combo[name=part_spec]');
		cityCombo.clearValue();
		
		var part_code = combo.getValue();
		var cass_list = {"part_code":part_code};
		me.getYhPartGGTypeStore().on('beforeload',function(store,options) {
		var new_params = { jsonString : Ext.JSON.encode(cass_list)};
        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhPartGGTypeStore().loadPage(1);
	},
	
	loaddetailstore: function(record) {
		var me = this;
		part_code = record.get('part_code');
		part_spec = record.get('part_spec');
		var cass_list = {"part_code":part_code
						,"part_spec":part_spec
						,"part_info":'<root> <part_code>'+part_code+'</part_code><part_spec>'+part_spec+'</part_spec>'};
		
		me.getYhPartInventoryQueryDetailStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhPartInventoryQueryDetailStore().loadPage(1);
	},
	
	print: function() {
			var me = this;
//			var records = me.getYhPartVoucherOut().getSelectionModel().getSelection();
			var param = {
				reportid : '080801'
			};
			
			var url = 'reportprint/toPrintAction.action';
			var para = '&paramJson=' + Ext.JSON.encode(param);
			window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
		},
	
	printdetail : function() {
		var me = this;
		Ext.ux.grid.DPrinter.print(me.getYhPartInventoryQueryDetail());
	},
	
	excel: function() {
		var me = this;
		var part_code = me.getYhPartInventoryQuery().down('combo[name=part_code]').getValue();
		var part_spec = me.getYhPartInventoryQuery().down('combo[name=part_spec]').getValue();
		var part_status = me.getYhPartInventoryQuery().down('combo[name=part_status]').getValue();
		var part_sort = me.getYhPartInventoryQuery().down('combo[name=part_sort]').getValue();
		var part_info = '<root>';
		if (!Ext.isEmpty(part_code)) {
			part_info += '<part_code>'+part_code+'</part_code>';
		}
		if (!Ext.isEmpty(part_spec)) {
			part_info += '<part_spec>'+part_spec+'</part_spec>';
		}
		if (!Ext.isEmpty(part_status)) {
			part_info += '<part_status>'+part_status+'</part_status>';
		}
		if (!Ext.isEmpty(part_sort)) {
			part_info += '<part_sort>'+part_sort+'</part_sort>';
		}
		if (Ext.Msg.confirm('提示', '确定要生成EXCEL吗   ？', function(btn) { 
		if (btn == 'yes') {
			var fileTitle =  encodeURI(encodeURI(me.getDate()+'零件库存'));
			var limit = me.getYhPartInventoryQuery().store.totalCount;
			var url = "cassette/getKcExportExcelAction.action?";
			var para = "id="+fileTitle+"&jsonString={\"part_info\":\""+part_info+"\"}&page=&start=0&limit="+limit;
			window.open("../xydyOA/" + url + para, "_blank");
		}}))
			;
	},
	
	beforevrefresh : function(v) {
	    v.scrollTop = v.el.dom.scrollTop;  
	    v.scrollHeight = v.el.dom.scrollHeight;  
    },
    
    vrefresh : function(v) {
 		v.el.dom.scrollTop = v.scrollTop  
                            + (v.scrollTop == 0  
                                    ? 0  
                                    : v.el.dom.scrollHeight  
                                            - v.scrollHeight);  
    },
    
    detailexcel: function() {
		var me = this;
		var cass_list = {"part_code":part_code
						,"part_spec":part_spec
						,"part_info":'<root> <part_code>'+part_code+'</part_code><part_spec>'+part_spec+'</part_spec>'};
		
		if (Ext.Msg.confirm('提示', '确定要生成EXCEL吗   ？', function(btn) { 
		if (btn == 'yes') {
			var limit = me.getYhPartInventoryQueryDetail().store.totalCount;
			var url = "cassette/getKcExportDetailExcelAction.action?";
			var para = "&jsonString={\"part_code\":"+part_code+
						",\"part_spec\":\""+part_spec+
						"\",\"part_info\":\"<root> <part_code>"+part_code+"</part_code><part_spec>"+part_spec+"</part_spec>\"}&page=&start=0&limit="+limit;
			window.open("../xydyOA/" + url + para, "_blank");
		}}))
			;
	},
	
	voucherDetail: function() {
		var me = this;
		record = me.getYhPartInventoryQueryDetail().getSelectionModel().getLastSelected();
		if(Ext.isEmpty(record)){
			Ext.Msg.alert('提示','请选择要查看的记录');
			return;
		}
		var cass_list = {"pv_id":parseInt(record.get('vouch_id'))};
		me.getYhPartInventoryQueryVoucherDetailStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(cass_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getYhPartInventoryQueryVoucherDetailStore().loadPage(1);
		me.voucherDetailView.show();
	},
	getDate:function(){
		var now=new Date()
		y=now.getFullYear()
		m=now.getMonth()+1
		d=now.getDate()
		m=m<10?"0"+m:m
		d=d<10?"0"+d:d
		return y+"-"+m+"-"+d
	},
	collect:function(){
		var me = this;
		me.getYhPartInOutCollectStore().load();
		me.collectView.show();
	},
	queryCollect:function(button){
		var me = this;
		var year = me.getYhPartInOutCollectWin().down('datefield[name=query_year]').getValue().toString().substr(11,4);
		me.getYhPartInOutCollectStore().on('beforeload',function(store,options){
				var cass_list = {"year":year};
				var new_params = { jsonString : Ext.JSON.encode(cass_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
			 me.getYhPartInOutCollectStore().loadPage(1);
	},
	printCollect: function() {
		var me = this;
		var year = me.getYhPartInOutCollectWin().down('datefield[name=query_year]').getValue().toString().substr(11,4);
		var param = {
			reportid : '080802',
			year : year
		};
		
		var url = 'reportprint/toPrintAction.action';
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open('../xydyOA/reportbuilder.jsp?action=' + url + para, '_blank');
	},
	//零件出入库汇总导出
	outPutExcel:function(){
		var me = this;
		var year = me.getYhPartInOutCollectWin().down('datefield[name=query_year]').getValue().toString().substr(11,4);
		var conditions = {
				year : year
				};
		var json = Ext.JSON.encode(conditions);
		var url = "cassette/exportExcelPartInOutCollectAction.action?";
		var fileTitle = encodeURI(encodeURI('零件出入库汇总'));
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
	}
	
})
