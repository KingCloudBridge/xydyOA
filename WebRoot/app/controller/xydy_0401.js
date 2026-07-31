Ext.define('XYDYOA.controller.xydy_0401', {
	extend : 'Ext.app.Controller',
	views : ['financial.AttendanceList','financial.AttendanceDetailList','financial.ImportExcel'],
	stores : ['Attendance', 'AttendanceDetail','EmployeeData', 'Public'],
	models : ['Attendance','AttendanceDetail', 'Common', 'Public'],
	requires : ['XYDYOA.store.DeptData', 'XYDYOA.store.EmployeeData'],
	refs : [{
				ref : "attendanceList",
				selector : "attendancelist"
			},{
				ref : "attendanceDetailList",
				selector : "attendancedetaillist"
			},{
				ref : "ImportExcel",
				selector : "importexcel"
			}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('attendancelist'));
		
		currModulePage.add(Ext.widget('attendancedetaillist'));
		
		me.importView = Ext.widget('importexcel');
		
		me.getAttendanceList().down('button[action=refresh]').on('click',me.refresh, me);
		//打开EXCEL对话框
		me.getAttendanceList().down('button[action=importData]').on('click',me.importData,me);
		//开始导入EXCEL
		me.importView.down('filefield[name=excel]').on('change',me.importexcel,me);
		
		me.getAttendanceDetailList().down('button[action=queryDetail]').on('click',me.queryDetail, me);
		me.getAttendanceDetailList().down('button[action=saveDetail]').on('click',me.saveDetail, me);
		me.getAttendanceDetailList().down('button[action=deleteDetail]').on('click',me.deleteDetail, me);

		
		me.getAttendanceStore().on('load',me.loadStore,me);
		me.getAttendanceList().on('select',me.selectRecord,me);
				
		me.getAttendanceDetailList().on('edit',me.edit,me);		
		this.control({});
	},
	//主store回调函数
	loadStore : function(store,records,successful){
		var me = this;
		if(successful){
			me.getAttendanceDetailStore().removeAll();
	    	if(store.getTotalCount()>0){
	    		if(!Ext.isEmpty(me.index)){
					me.getAttendanceList().getSelectionModel().select(me.index);
				}else{
					me.getAttendanceList().getSelectionModel().select(0);
				}
	    	}else{
	    		Ext.Msg.alert('提示', '未查到相关数据！');
	    	}
		}else{
			 Ext.Msg.alert('提示', '数据加载失败！');
		}
	},
	selectRecord : function(grid,record,index){
		var me = this;me.index=index;
		me.getAttendanceDetailStore().on('beforeload',function(store,options) {
			var new_params = { empCode : record.get('emp_code')};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getAttendanceDetailStore().load();
	},
	refresh : function(button) {
		var me = this;
		me.getAttendanceStore().load();
	},
	importData : function(button) {
		var me = this;
		me.importView.show();
	},
	importexcel : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'financial/importAttAction.action',
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>提交成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				Ext.Msg.alert('提示', '导入成功');
				me.getImportExcel().close();
				me.getAttendanceStore().load();
			},
			failure : function(form, action) {
				Ext.Msg.alert('提示', '导入失败');
				me.getImportExcel().close();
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
	queryDetail : function(button) {
		var me = this;
		me.getAttendanceStore().load();
	},
	saveDetail : function(button) {
		var me = this,record = me.getAttendanceList().getSelectionModel().getLastSelected();
		if(!Ext.isEmpty(record)){
			var empCode = record.get('emp_code');
			Ext.Ajax.request({
				url : 'financial/saveDetailAction.action',
				params : {empCode : empCode},
				callback: function(action, success, response){
					if(success){
						me.getAttendanceStore().load();
					}else{
						Ext.Msg.alert('提示', '插入数据失败！');
					}
				}	
			});
		}
	},
	deleteDetail : function(button) {
		var me = this,record = me.getAttendanceDetailList().getSelectionModel().getLastSelected();
		if(!Ext.isEmpty(record)){
			var id = record.get('id');
			Ext.Ajax.request({
				url : 'financial/delDetailAction.action',
				params : {id : id},
				callback: function(action, success, response){
					if(success){
						me.getAttendanceStore().load();
					}else{
						Ext.Msg.alert('提示', '删除数据失败！');
					}
				}	
			});
		}
	},
	edit : function(editor, e) {
		var me = this;
		e.record.commit();
		var data = e.record.data;
		delete data['emp_name'];
		var jsonData = Ext.JSON.encode(data);
		if(!Ext.isEmpty(jsonData)){
			Ext.Ajax.request({
				url : 'financial/updateDetailAction.action',
				params : {jsonString : jsonData},
				callback: function(action, success, response){
					if(success){
						me.getAttendanceStore().load();
					}else{
						Ext.Msg.alert('提示', '数据更新失败！');
					}
				}	
			});
		}
	}
});