Ext.define('XYDYOA.controller.xydy_0602',{
	extend: 'Ext.app.Controller',
	views: ['medicine.YhDruginfoList','medicine.EditDruginfo','medicine.YhDruginfoLogList','medicine.EditDruginfoLog','medicine.DrugInfoImportExcel'],
	stores: ['DictYhDruginfoAll','YhDruginfoLog'],
	models: ['DictYhDruginfo','YhDruginfoLog'],
	requires : ['XYDYOA.store.AgencyData',
				'XYDYOA.store.YhPartTypeData',
				'XYDYOA.store.YhManufactureData'],
	refs: [{
		ref: "yhDruginfoLogList",
		selector: "yhdruginfologlist"
	},{
		ref: "yhDruginfoList",
		selector: "yhdruginfolist"
	},{
		ref: "DrugInfoImportExcel",
		selector: "druginfoimportexcel"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('yhdruginfolist'));
		currModulePage.add(Ext.widget('yhdruginfologlist'));
		me.view = Ext.widget('editdruginfo');
		me.logview = Ext.widget('editdruginfolog');
		me.excelview = Ext.widget('druginfoimportexcel');
		me.getYhDruginfoList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getYhDruginfoList().down('button[action=add]').on('click',me.add,me);
		me.getYhDruginfoList().down('button[action=update]').on('click',me.update,me);
		me.getYhDruginfoList().down('button[action=del]').on('click',me.del,me);
		me.getYhDruginfoList().on('itemdblclick',me.loadview,me);
		me.getYhDruginfoList().down('button[action=query]').on('click',me.query,me);
		me.getYhDruginfoList().down('button[action=reset]').on('click',me.reset,me);
		me.getYhDruginfoList().down('button[action=cancel]').on('click',me.cancel,me);
		me.getYhDruginfoList().down('splitbutton').menu.items.items[0].on('click',me.input,me);//添加导入
		me.excelview.down('filefield[name=excel]').on('change',me.importexcel,me);
		me.getYhDruginfoList().down('splitbutton').menu.items.items[1].on('click',me.outputExcel,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		
		
		me.getYhDruginfoLogList().on('itemdblclick',me.loadlogview,me);
		me.getYhDruginfoLogList().on('itemmouseenter',me.showlogts,me);
//		me.view.down('textfield[name=drug_name]').on('blur',me.createPYCode,me);
		this.control({
		})
		
	},
	//刷新
	refresh: function(button){
		var me = this;
//		me.getDictYhDruginfoStore().load();
		me.getYhDruginfoLogStore().load();
		me.query(button);
	},
	//查询
	query: function(button) {
		var me = this;
		me.getDictYhDruginfoAllStore().on('beforeload',function(store,options){
			drug_code = me.getYhDruginfoList().down('textfield[name=drug_code]').getValue();
			drug_goodsname = me.getYhDruginfoList().down('textfield[name=drug_goodsname]').getValue();
			yp_name = me.getYhDruginfoList().down('textfield[name=yp_name]').getValue();
//			yp_spec = me.getYhDruginfoList().down('textfield[name=yp_spec]').getValue();
			yp_manufacture =me.getYhDruginfoList().down('textfield[name=yp_manufacture]').getValue();
			vane = me.getYhDruginfoList().down('textfield[name=vane]').getValue();
			var drug_list = {"drug_code":drug_code,"drug_goodsname":drug_goodsname,"yp_name":yp_name,"yp_manufacture":yp_manufacture,"vane":vane};
			var new_params = {jsonString : Ext.JSON.encode(drug_list)};
			Ext.apply(store.proxy.extraParams, new_params);
		})
		me.getDictYhDruginfoAllStore().currentPage=1;
		me.getDictYhDruginfoAllStore().load(); 
	},
	//重置
	reset: function(button) {
		var me = this;
		me.getYhDruginfoList().down('textfield[name=drug_code]').reset();
		me.getYhDruginfoList().down('textfield[name=drug_goodsname]').reset();
		me.getYhDruginfoList().down('textfield[name=yp_name]').reset();
		me.getYhDruginfoList().down('textfield[name=vane]').reset();
//		me.getYhDruginfoList().down('textfield[name=yp_spec]').reset();
		me.getYhDruginfoList().down('textfield[name=yp_manufacture]').reset();
	},
	//添加
	add: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">添加药品信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('selector[name=source_hosp]').setReadOnly(false);
		me.view.down('selector[name=source_hosp]').setFieldStyle('color:black;background:white;');
		Ext.Ajax.request( {
			url : 'medicine/queryyhparttypeidAction.action',
			callback : function(option, success, response) {
				if (success) {
//					me.view.down('hidden[name=drug_code]').setValue(Ext.decode(response.responseText).id);
					me.view.down('textfield[name=drug_code]').setValue(parseInt(Ext.decode(response.responseText).id));
				}
			}
		});

		me.view.show();
	},
	//修改
	update: function(button) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药品信息</span>');
		record = me.getYhDruginfoList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('datefield[name=reg_date]').setValue(new Date());
		me.view.down('selector[name=source_hosp]').setReadOnly(false);
		me.view.down('selector[name=source_hosp]').setFieldStyle('color:black;background:transparent;');
		me.view.show();
	},
	//双击打开
	loadview: function(grid,record) {
		var me = this;
		me.view.setTitle('<span class="commoncss">修改药品信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.view.down('datefield[name=reg_date]').setValue(new Date());
		me.view.down('selector[name=source_hosp]').setReadOnly(false);
		me.view.down('selector[name=source_hosp]').setFieldStyle('color:black;background:transparent;');
		me.view.show();
	},
	//保存
	save: function(button){
		var me = this, win = button.up('window');
		form = win.down('form');
		var data = form.getValues();
		delete data['hosp_code'];
		delete data['vane_code'];
		delete data['manufacture_name'];
		var jsonData = Ext.JSON.encode(data);
		var yh_drug_empname = Ext.util.Cookies.get('empName');
		form.getForm().submit({
			clientValidation: true,
			url: (win.saveOrUpdate=='1')?'medicine/updateyhdruginfoAction.action':'medicine/saveyhdruginfoAction.action',
			params: {
				jsonString : jsonData,
				yhDrugLogEmpname : yh_drug_empname
			},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictYhDruginfoAllStore().load();
				me.getYhDruginfoLogStore().load();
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
		})
	},
	//删除
	del: function(button) {
		var me = this, records=me.getYhDruginfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
		delete data['vane_code'];
		delete data['manufacture_name'];
		var jsonData = Ext.JSON.encode(data);
		var yh_drug_empname = Ext.util.Cookies.get('empName');
		if (Ext.Msg.confirm('提示', '确定你选择的(名称：'+records[0].get('drug_name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'medicine/delyhdruginfoAction.action',
				params : {jsonString : jsonData,
						yhDrugLogEmpname : yh_drug_empname},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getDictYhDruginfoAllStore().remove(records);
						me.getYhDruginfoLogStore().load();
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
	//生成拼音code
		createPYCode:function(){
			var me = this;
			var namestr=me.view.down('textfield[name=drug_name]').getValue();
			var PY = XYDYOA.tinyCfg.PYCode;
			var len=namestr.length;
			var codestr='';
			for(var i=0;i<len;i=i+1)
			{
				var tempnamestr=namestr.substr(i,1);
				var tempcodestr='';
				for(var t in PY)
				{
					if(PY[t].indexOf(tempnamestr)!=-1)
					{
						tempcodestr=t.substr(0,1).toUpperCase();
						break;
					}
				}
				codestr+=tempcodestr;
			}
			me.view.down('textfield[name=py_code]').setValue(codestr);
	},
	//打开日志详情
	loadlogview: function(grid,record) {
		var me = this;
		me.logview.down('form').loadRecord(record);
		me.logview.show();
	},
	//显示提示信息
	showlogts: function(field, t){
		   Ext.QuickTips.init(); 
                 Ext.QuickTips.register({ 
                 target : field.el, 
                 text : "双击可显示详细信息",
                 dismissDelay: 2000
                }) 
             
	},
    input: function(button) {
    	var me = this;
    	me.excelview.setTitle('<span class="commoncss">导入药品数据</span>');
    	me.excelview.down('textfield').setFieldLabel('导入药品数据');
    	me.excelview.show();
    },
	importexcel: function (button) {
    	var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		
		form.getForm().submit({
			clientValidation : true,
			url : 'medicine/saveDrugExcelAction.action',
			params : {
				jsonString : jsonData
				},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '导入成功');
				me.excelview.close();
				me.getYhDruginfoLogStore().load();	
			},
			failure : function(form, action) {
				Ext.Msg.alert('提示', '导入失败');
				me.excelview.close();
				var msg = Ext.decode(action.response.responseText);
				if (msg.message != ''){
					Ext.Msg.alert('提示', msg.message);
				}
				else if (action.failureType == 'server') {
					Ext.Msg.alert('提示', '保存失败,服务器端错误');
				}
				else if (action.failureType == 'connect') {
					Ext.Msg.alert('连接错误', '指定路径连接错误!');
				}
				else if (action.failureType == 'client') {
					Ext.Msg.alert('提示', '数据错误，非法提交');
				}
				
			}
		
		});
	},
	outputExcel:function(){
		var me = this,record = me.getYhDruginfoList().getSelectionModel().getSelection();
//		if (Ext.isEmpty(record)){
//			Ext.Msg.alert('提示','请选择要导出的药品信息！');
//			return;
//		}
		
		if(me.getDictYhDruginfoAllStore().totalCount == 0)
			return;

		var param = {
			reportid : '060211',
			drug_code : ''
		};
		
		var url = "reportprint/toExcelAction.action?";
		var para = '&paramJson=' + Ext.JSON.encode(param);
		window.open("../xydyOA/" + url + para, "_blank");
	},
	//作废药盒
	cancel:function(){
		var me = this,records = me.getYhDruginfoList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)){
			Ext.Msg.alert('提示','请选择要作废的药品信息！');
			return;
		}
		var data = records[0].data;
		var conditions = {drug_code:'',emp_name:''};
		conditions.drug_code = records[0].get('drug_code');
		conditions.emp_name = Ext.util.Cookies.get('auditEmpName');
		var json = Ext.JSON.encode(conditions);
		if (Ext.Msg.confirm('提示', '确定你选择的(名称：'+records[0].get('drug_name')+')药品要作废吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'medicine/cancelYhDrugInfoAction.action',
				params : {jsonString : json},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>作废成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictYhDruginfoAllStore().load();
						me.getYhDruginfoLogStore().load();
					}
					if (success == false) {
						var msg = ['作废失败！'];
						alert(msg.join(''));
					}
				}
			}
			Ext.Ajax.request(requestConfig);
		}}));
	}
	
})