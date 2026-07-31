/**
 * 项目进度明细controller
 * 
 * @author Pumbaa
 * @2015-6-16 14:23:44
 */
Ext.define('XYDYOA.controller.xydy_0303', {
	extend : 'Ext.app.Controller',
	views : ['market.ProjectRecordList','market.EditProjectRecord','market.EditProjectRecordMessageSchedule',
	         'market.ProjectRecordAttachmentList','market.EditProjectRecordAttachment','market.ProjectRecordChargeList',
	         'market.EditProjectRecordCharge','market.ProjectRecordACList'],
	stores : ['ProjectRecord','ProjectRecordAttachment','ProjectRecordCharge','ProjectData','EventData','EmployeeData','DictCProject'],
	models : ['ProjectRecord','ProjectRecordAttachment','ProjectRecordCharge','Common','DictCProject'],
	requires: [
               'XYDYOA.store.EventData',
               'XYDYOA.store.EmployeeData'
              ],
	refs : [{
			ref : "projectRecordList",
			selector : "projectrecordlist"
		  },{
			ref : "editProjectRecord",
			selector : "editprojectrecord"
		  },{
			ref : "projectRecordAttachmentList",
			selector : "projectrecordattachmentlist"
		  },{
			ref : "editProjectRecordAttachment",
			selector : "editprojectrecordattachment"
		  },{
			ref : "projectRecordChargeList",
			selector : "projectrecordchargelist"
		  },{
			ref : "editProjectRecordCharge",
			selector : "editprojectrecordcharge"
		  },{
			ref : "projectRecordACList",
			selector : "projectrecordaclist"
		  }],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('projectrecordlist'));
		currModulePage.add(Ext.widget('projectrecordaclist'));
		me.editwin = Ext.widget('editprojectrecord');
		me.editwina = Ext.widget('editprojectrecordattachment');
		me.editwinc = Ext.widget('editprojectrecordcharge');
		
		me.getProjectRecordList().on('itemclick',me.loadProjectRecordAttachmentChargeList,me);
		me.getProjectRecordList().on('itemdblclick',me.loadProjectRecordForm,me);
		me.getProjectRecordList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getProjectRecordList().down('button[action=addProjectRecord]').on('click',me.addProjectRecord,me);
		me.getProjectRecordList().down('button[action=updateProjectRecord]').on('click',me.updateProjectRecord,me);
		me.getProjectRecordList().down('button[action=delProjectRecord]').on('click',me.delProjectRecord,me);
		me.getProjectRecordList().down('selector[name=prj_name]').on('select',me.search,me);
		me.editwin.down('button[action=save]').on('click',me.saveProjectRecord,me);
		me.editwin.down('button[action=previous]').on('click',me.scroll,me);
		me.editwin.down('button[action=next]').on('click',me.scroll,me);
		me.editwin.down('selector[name=event_type_ref]').on('select',me.changeEventDataForm,me);
		me.editwin.down('selector[name=emp_name]').on('select',me.addEmp,me);
		
		me.getProjectRecordAttachmentList().on('itemdblclick',me.showProjectRecordAttachment,me);
		me.getProjectRecordAttachmentList().down('button[action=refreshProjectRecordAttachment]').on('click',me.refreshProjectRecordAttachment,me);
		me.getProjectRecordAttachmentList().down('button[action=addProjectRecordAttachment]').on('click',me.addProjectRecordAttachment,me);
		me.getProjectRecordAttachmentList().down('button[action=delProjectRecordAttachment]').on('click',me.delProjectRecordAttachment,me);
		me.editwina.down('button[action=save]').on('click',me.saveProjectRecordAttachment,me);
		
		me.getProjectRecordChargeList().down('button[action=refreshProjectRecordCharge]').on('click',me.refreshProjectRecordCharge,me);
		me.getProjectRecordChargeList().down('button[action=addProjectRecordCharge]').on('click',me.addProjectRecordCharge,me);
		me.getProjectRecordChargeList().down('button[action=delProjectRecordCharge]').on('click',me.delProjectRecordCharge,me);
		me.editwinc.down('button[action=save]').on('click',me.saveProjectRecordCharge,me);
		this.control({});
		
		var store=me.getProjectRecordStore();
		store.on('beforeload', function(store, options) {
			var code = me.getProjectRecordList().down('selector[name=prj_name]').hiddenEl.getValue();
			var new_params = {code : code};
			Ext.apply(store.proxy.extraParams, new_params);
		});
	},
	refresh : function(button) {
		var me = this;
		me.search(button);
	},
	loadProjectRecordAttachmentChargeList : function(grid, record) {
		var recordid=this.getProjectRecordList().getSelectionModel().getLastSelected().data['record_id'];
		var storea=this.getProjectRecordAttachmentStore();
		storea.on('beforeload', function(storea, options) {
			var new_params = {code : recordid};
			Ext.apply(storea.proxy.extraParams, new_params);
		});
		storea.load();
		this.editwina.down('form').form.findField('record_id').setValue(recordid);
		this.getProjectRecordAttachmentList().setTitle("项目进度明细附件列表("+recordid+")");
		var storec=this.getProjectRecordChargeStore();
		storec.on('beforeload', function(storec, options) {
			var new_params = {
				code : recordid
			};
			Ext.apply(storec.proxy.extraParams, new_params);
		});
		storec.load();
		this.editwinc.down('form').form.findField('record_id').setValue(recordid);
		this.getProjectRecordChargeList().setTitle("项目进度明细费用列表("+recordid+")");
	},
	loadProjectRecordForm : function(grid, record) {
		var me = this;
		if(Ext.util.Cookies.get('empSn')==record.data.record_emp)
			me.editwin.down('checkbox[name=isNotify]').setReadOnly(false);
		else
			me.editwin.down('checkbox[name=isNotify]').setReadOnly(true);
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(record);
		me.editwin.down('checkbox[name=isNotify]').setValue(false);
		me.editwin.down('selector[name=event_type_ref]').setReadOnly(true);
		me.buildEventDataForm(record.data.event_data);
		me.editwin.show();
	},
	addProjectRecord : function(button) {
		var me = this;
		var prjcoderef = me.getProjectRecordList().down('selector[name=prj_name]').getValue();
		var prjcode = me.getProjectRecordList().down('selector[name=prj_name]').hiddenEl.getValue();
		if(prjcoderef==''||prjcode=='') {
			Ext.Msg.alert('提示','请先选择项目！');
			return;
		}
		me.editwin.saveOrUpdate = '0';
		me.editwin.down('form').form.reset();
		me.editwin.down('displayfield[name=prj_code_ref]').setValue(prjcoderef);
		me.editwin.down('hiddenfield[name=prj_code]').setValue(prjcode);
		me.editwin.down('selector[name=event_type_ref]').setReadOnly(false);
		me.editwin.down('checkbox[name=isNotify]').setValue(false);
		me.editwin.down('checkbox[name=isNotify]').setReadOnly(false);
		me.buildEventDataForm('');
		me.editwin.show();
	},
	updateProjectRecord : function(button) {
		var me = this;
		var record = me.getProjectRecordList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
			Ext.Msg.alert('提示','请选择要修改的数据！');
			return;
		}
		if(Ext.util.Cookies.get('empSn')== record.data.record_emp)
			me.editwin.down('checkbox[name=isNotify]').setReadOnly(false);
		else
			me.editwin.down('checkbox[name=isNotify]').setReadOnly(true);
		me.editwin.saveOrUpdate = '1';
		me.editwin.down('form').loadRecord(record);
		me.editwin.down('checkbox[name=isNotify]').setValue(false);
		me.editwin.down('selector[name=event_type_ref]').setReadOnly(true);
		me.buildEventDataForm(record.data.event_data);
		me.editwin.show();
	},
	saveProjectRecord : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		var store = me.getEventDataStore();
		var index = store.findExact('code', data['event_type']);
		if(data['isNotify'])
			data['message_status']=1;
		else
			data['message_status']=0;
		if(index!=-1)
		{
			var schema = store.getAt(index).data.d_code;
			var schemaObject=Ext.JSON.decode(schema);
			//先将eventdata框里的值替换到eventdata串中
			for(var i=0;i<schemaObject.count;i=i+1)
			{
				schemaObject.value[i]=data[schemaObject.field[i].name];
			}
			data.event_data=Ext.JSON.encode(schemaObject);
			delete data['event_type_ref'];
			delete data['emp_name'];
			delete data['emp_code'];
			delete data['isNotify'];
			//带发送微信企业号列表
			var wechatNo = data['wechat_no'];
			delete data['wechat_no'];
			//循环删除eventdata数据框
			for(var i=0;i<schemaObject.count;i=i+1)
			{
				delete data[schemaObject.field[i].name];
			}
		}
		data['group_member_info']=data['group_member_info'].trim();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'market/updateProjectRecordAction.action':'market/saveProjectRecordAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getProjectRecordStore().load();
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
		//发送消息
		if(win.down("checkbox[name=isNotify]").value)
		{
			var msgObject = {
				"message_id":"-1",
				"message_type":"2",
				"message_content":"",
				"send_emp":"",
				"wechat_no":"",
				"receive_emp":"",
				"occur_time":"",
				"send_time":"",
				"status":"0"};
			
			var content = data["record_content"];
			var extra = "(项目信息获取失败)";
			var store = me.getDictCProjectStore();
			var index = store.findExact('prj_code', data['prj_code']);
			if(index!=-1)
			{
				var project = store.getAt(index).data;
				extra="项目："+project.prj_name+"\n医院："+project.hosp_name+"\n代理："+project.agent_name;
			}
			var sendEmp = data["record_emp"];
			var receiveEmp = data["group_member_info"];
			msgObject.message_content = content+'\n\n──────────\n'+extra;
			msgObject.send_emp = sendEmp;
			msgObject.wechat_no = wechatNo;
			msgObject.receive_emp = receiveEmp;
			var message = Ext.JSON.encode(msgObject);
			var requestConfig = {
				url : 'message/sendMessageAction.action',
				params : {jsonString : message},
				method : 'POST'
			}
			Ext.Ajax.request(requestConfig);
		}
	},
	delProjectRecord : function(button) {
		var me = this;
		var records = me.getProjectRecordList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			delete data['prj_code_ref'];
			delete data['event_type_ref'];
			delete data['record_emp_ref'];
			delete data['task_id_ref'];
			delete data['emp_name'];
			delete data['emp_code'];
			//循环删除eventdata数据框
			var eventdata=data.event_data;
			var eventdataObject=Ext.JSON.decode(eventdata);
			for(var i=0;i<eventdataObject.count;i=i+1)
			{
				delete data[eventdataObject.field[i].name];
			}
			data['group_member_info']=data['group_member_info'].trim();
			var jsonData = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'market/delProjectRecordAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getProjectRecordStore().load();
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
	search : function(button) {
		var me = this;
		me.getProjectRecordStore().currentPage=1;
		me.getProjectRecordStore().load();
	},
	addEmp : function(button) {
		var me = this;
		var selector = me.editwin.down('selector[name=emp_name]');
		var userList = me.editwin.down('form').form.findField('group_member_info');
		
		//组合选中员工和其微信号
		var empcode = selector.hiddenEl.getValue();
		var store = me.getEmployeeDataStore();
		var index = store.findExact('code', empcode);
		var empName,weChatNo;
		
		if(index!=-1)
		{
			var employee = store.getAt(index);
			empName = employee.get('name');
			weChatNo = employee.get('d_code');
		}
		
		var wechatNofield = me.editwin.down('form').form.findField('wechat_no');
		var weChatNoString = weChatNo + '|' + wechatNofield.getValue();
		wechatNofield.setValue(weChatNoString.substring(0,weChatNoString.length-1));
		
		
		userList.setValue(userList.getValue()+'\n'+empName+'('+weChatNo+')');
		selector.setValue('');
		selector.hiddenEl.setValue('');
		selector.focus();
	},
	scroll : function(button) {
		var me = this;
		//获取选中行id
		var currentShowId = me.editwin.down('form').form.findField('record_id').getValue();
		//遍历列表所有id，确定下一个id
		var store = me.getProjectRecordStore();
		var rowcount = store.getCount();
		var i = 0;
		var nextShowId = -1;
		var lastTempId = -1;
		store.each(function (record) {
			i = i + 1;
			var tempId = record.data.record_id;
			if(tempId==currentShowId)
			{
				if(button.para=='-1')
					nextShowId = lastTempId;
				if(button.para=='+1')
					i = rowcount - 1;
			}
			lastTempId = tempId;
			if(i == rowcount && button.para=='+1')
				nextShowId = lastTempId;
		});
		
		//显示记录内容
		if(nextShowId!=-1)
		{
			var index = store.findExact('record_id', nextShowId);
			if (index != -1) {
				var record = store.getAt(index);
				me.editwin.down('form').loadRecord(record);
				me.buildEventDataForm(record.data.event_data);
				me.editwin.down('checkbox[name=isNotify]').setValue(false);
				if(Ext.util.Cookies.get('empSn')==record.data.record_emp)
					me.editwin.down('checkbox[name=isNotify]').setReadOnly(false);
				else
					me.editwin.down('checkbox[name=isNotify]').setReadOnly(true);
			}
			else
				me.editwin.down('form').form.reset();
		}
	},
	changeEventDataForm : function(){
		var me = this;
		var eventtypecode = me.editwin.down('selector[name=event_type_ref]').hiddenEl.getValue();
		var store = me.getEventDataStore();
		var index = store.findExact('code', eventtypecode);
		var schema = store.getAt(index).data.d_code;
		me.buildEventDataForm(schema);
	},
	// 创建事件数据表单
	buildEventDataForm : function(eventdataString) {
		var me = this;
		var win=me.editwin;
		var eventdatafc=win.down('fieldcontainer[name=eventdatafc]');
		eventdatafc.removeAll();
		if(eventdataString!=null && eventdataString != '')
		{
			var eventdataObject=Ext.JSON.decode(eventdataString);
			var field;
			for(var i=0;i<eventdataObject.count;i=i+1)
			{
				switch (eventdataObject.field[i].xtype)
				{
					case 'textfield' :
						field=new Ext.form.field.Text({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,blankText:'不能为空！'});
						break;
					case 'datefield' :
						field=new Ext.form.field.Date({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,blankText:'不能为空！',format:'Y-m-d H:i:s'});
						break;
					default:
						field=new Ext.form.field.Text({name:eventdataObject.field[i].name, fieldLabel:eventdataObject.field[i].fieldLabel, value:eventdataObject.value[i], labelWidth:80,width:'100%',allowBlank:false,blankText:'不能为空！'});
				}
				eventdatafc.add(field);
			}
		}
	},
	refreshProjectRecordAttachment : function(button) {
		this.getProjectRecordAttachmentStore().load();
	},
	addProjectRecordAttachment : function(button) {
		var me = this;
		if(me.editwina.down('form').form.findField('record_id').getValue()=='-1')
			Ext.Msg.alert('提示','请先从左侧选择进度明细！');
		else
			me.editwina.show();
	},
	delProjectRecordAttachment : function(button) {
		var me = this;
		var records = this.getProjectRecordAttachmentList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			
			var jsonString = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'market/delProjectRecordAttachmentAction.action',
				params : {jsonString : jsonString},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getProjectRecordAttachmentStore().load();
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
	saveProjectRecordAttachment : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		form.form.findField('file_name').setValue(form.form.findField('attachment').getValue());
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'market/saveProjectRecordAttachmentAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getProjectRecordAttachmentStore().load();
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
	showProjectRecordAttachment : function(grid, record) {
		var me = this;
		var code = record.get('record_id');
		var id = record.get('attach_id');
		
		var url="market/downloadProjectRecordAttachmentAction.action";
		var para="&code="+code+"&id="+id;
		window.open("../xydyOA/downloadfile.jsp?action="+url+para,"_blank");
	},
	refreshProjectRecordCharge : function(button) {
		this.getProjectRecordChargeStore().load();
	},
	addProjectRecordCharge : function(button) {
		var me = this;
		if(me.editwinc.down('form').form.findField('record_id').getValue()=='-1')
			Ext.Msg.alert('提示','请先从左侧选择进度明细！');
		else
			me.editwinc.show();
	},
	delProjectRecordCharge : function(button) {
		var me = this;
		var records = this.getProjectRecordChargeList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
			var data = records[0].data;
			var jsonString = Ext.JSON.encode(data);
			var requestConfig = {
				clientValidation : true,
				url : 'market/delProjectRecordChargeAction.action',
				params : {jsonString : jsonString},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getProjectRecordChargeStore().load();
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
	saveProjectRecordCharge : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation : true,
			url : 'market/saveProjectRecordChargeAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getProjectRecordChargeStore().load();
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
	}
});