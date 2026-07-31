Ext.define('XYDYOA.controller.xydy_0517', {
	extend: 'Ext.app.Controller',
	views: ['dict.DictWorkDayList'],
	stores: ['DictWorkDay'],
	models: ['DictWorkDay'],
	refs: [{
		ref: "dictWorkDayList",
		selector: "dictworkdaylist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictworkdaylist'));
		me.getDictWorkDayList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictWorkDayList().down('button[action=add]').on('click',me.add,me);
		me.getDictWorkDayList().on('edit',me.save,me);
		me.getDictWorkDayList().on('itemdblclick',me.update,me);
		me.getDictWorkDayList().down('button[action=del]').on('click',me.del,me);
		this.control({});
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.getDictWorkDayStore().load();
	},
	//添加
	add: function(button){
		var me = this;
		me.getDictWorkDayList.saveOrUpdate = '0';
		var data=[{
			'kq_date':'',
			'kq_work_days':''
		}];
        me.getDictWorkDayStore().insert(0,data);//可以自定义在stroe的某个位置插入一行数据。
		//store.loadData(data,true);//在store的最后添加一行数据
//        rowEditing.cancelEdit();
//		rowEditing.startEdit(0,0);
	},
	//删除工作日
	del: function(button){
		var me = this,record = me.getDictWorkDayList().getSelectionModel().getSelection();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示','确定你选择的(时间:'+record[0].get('kq_date')+')(工作日：'+record[0].get('kq_work_days')+')要删除吗   ？',function

(btn){ 
			if(btn=='yes'){
				var data = record[0].data;
				var jsonData = Ext.JSON.encode(data);
				var requestConfig = {
					clientValidation : true,
					url : 'zd/delDictworkDayAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					callback : function(options, success, response) {
						if (success == true) {
							var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
							sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
							me.getDictWorkDayStore().remove(record);
						}
						if (success == false) {
							var msg = ['删除失败！'];
							alert(msg.join(''));
						}
					}
				}
				Ext.Ajax.request(requestConfig);
		
		}})) {}
	
	},
	//修改工作日
	update: function(frid, record){
		var me = this;
		if (record.get('kq_work_days') == ''&&record.get('kq_date') == '' ){
			me.getDictWorkDayList.saveOrUpdate = '0';
		} else {
			Ext.MessageBox.alert("提示","考勤不允许修改，请删除后再添加");
			me.getDictWorkDayStore().load();
//			me.getDictWorkDayList.saveOrUpdate = '1';
		}
	},
	save:   function(editor, table, td, cellIndex, record, tr, rowIndex, e) {
		var me = this,record = me.getDictWorkDayList().getSelectionModel().getSelection();
			//自动生成餐补
			var data = record[0].data;
			var Year = data.kq_date.getFullYear();
			var Month = data.kq_date.getMonth()+1;
			if (Month < 10) {
				Month="0"+Month;
			}
			var date = Year+""+Month;
			data.kq_date = date;
			var jsonData = Ext.JSON.encode(data);
			Ext.Ajax.request({
				url : (me.getDictWorkDayList.saveOrUpdate=='1')?'zd/updateDictworkDayAction.action':'zd/saveDictworkDayAction.action',
				params : {jsonString : jsonData},
				callback: function(option, success, response){
					if(success == true){
//						td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">同步成功</a>';
						me.getDictWorkDayStore().load();
					}else{
//						td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">同步失败</a>';
				}
			}
		});
	}
});