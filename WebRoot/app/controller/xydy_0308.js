Ext.define('XYDYOA.controller.xydy_0308', {
	extend : 'Ext.app.Controller',
	views : ['sysMgr.MessageList','sysMgr.EditMessage','sysMgr.MessageEmployeeForm','sysMgr.EmployeeForm'],
	stores : ['Role','DeptEmployee','MessageRecord'],
	models : ['Role','DeptEmployee','MessageRecord'],
	refs : [{
		ref : "messageList",
		selector : "messagelist"
	  },{
		ref : "editMessage",
		selector : "editmessage"
	  },{
		ref : "employeeForm",
		selector : "employeeform"
	  },{
		ref : "messageEmployeeForm",
		selector : "messageemployeeform"
	  }],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('messagelist'));
		
		me.editwin = Ext.widget('editmessage');
		me.listwin = Ext.widget('messageemployeeform');
		
		me.getMessageList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getMessageList().down('button[action=sendMessage]').on('click',me.sendMessage,me);
		me.getMessageList().down('button[action=openMessage]').on('click',me.openMessage,me);
		me.getMessageList().down('button[action=cancelMessage]').on('click',me.cancelMessage,me);
		me.getMessageList().on('itemdblclick',me.loadMessageForm,me);
		
		me.editwin.down('button[action=send]').on('click',me.send,me);
		me.editwin.down('button[action=choose]').on('click',me.choose,me);
		me.editwin.down('textareafield[name=receive_emp]').on('focus',me.choose,me);
		me.listwin.down('button[action=confirm]').on('click',me.confirm,me);
		me.listwin.on('afterrender',me.afterrender,me);
		this.control({});
	},
	refresh : function(button) {
		var me = this;
		me.getMessageRecordStore().load();
	},
	loadMessageForm : function(grid, record) {
		var me = this;
		me.editwin.down('form').loadRecord(record);
		me.editwin.down('button[action=send]').setDisabled(true);
		me.editwin.down('button[action=choose]').setDisabled(true);
		me.editwin.show();
	},
	openMessage : function(button) {
		var me = this;
		
		var records = me.getMessageList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要查看的数据！');
			return;
		}
		me.editwin.down('form').loadRecord(records[0]);
		me.editwin.down('button[action=send]').setDisabled(true);
		me.editwin.down('button[action=choose]').setDisabled(true);
		me.editwin.show();
	},
	sendMessage : function(button) {
		var me = this;
		me.editwin.down('form').form.reset();
		me.editwin.down('button[action=send]').setDisabled(false);
		me.editwin.down('button[action=choose]').setDisabled(false);
		
		me.editwin.show();
	},
	send : function(button) {
		var me = this;
		var win = button.up('window'); 
		var form = win.down('form');
		var data = form.getValues();
		//定时发送消息
		if(data['send_time']!='')
			data['message_type'] = '1';
		var jsonString= Ext.JSON.encode(data);
		console.log(jsonString);
		form.getForm().submit({
			clientValidation : true,
			url : 'message/sendMessageAction.action',
			params : {jsonString : jsonString},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>发送成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getMessageRecordStore().load();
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
	choose : function(button) {
		var me = this;
		me.listwin.show();
		// 清除已选人员
		var list = me.editwin.down('form').form.findField('receive_emp').getValue();
		if(Ext.isEmpty(list))
		{
			var chkboxes = 	Ext.getCmp('xydy-03-08-allCheck').up('form').query('checkbox[name="employees"]');
			for(var i = 0; i < chkboxes.length; i = i + 1)
				chkboxes[i].setValue(false);
		}
	},
	confirm : function(button) {
		var me = this;
		var win = button.up('window');
		var form = Ext.getCmp('xtEmployeeForm').getForm();
		if(!form.isValid()){
			return;
		}
		var submitValue = form.getValues();
		empcodes = submitValue.employees;
		var wechatNo = '';
		if(empcodes instanceof Array)
		{
			for(var i=0;i<empcodes.length;i++)
			{
				var user = empcodes[i];
				wechatNo = user.substring(user.indexOf("(")+1,user.indexOf(")"))+'|'+wechatNo;
			}
			wechatNo = wechatNo.substring(0,wechatNo.length-1);
		}else
		{
			wechatNo = empcodes.substring(empcodes.indexOf("(")+1,empcodes.indexOf(")"));
		}
		var textarea = me.editwin.down('textarea[name=receive_emp]');
		textarea.setValue(empcodes.toString().replace(/,/g,"\n"));
		var wechatNoList = me.editwin.down('hiddenfield[name=wechat_no]');
		wechatNoList.setValue(wechatNo);
		win.close();
	},
	cancelMessage : function(button) {
		var me = this;
		
		var records = me.getMessageList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要取消的消息！');
			return;
		}
		if (records[0].data['status']!='2') {
			Ext.Msg.alert('提示','只能取消待发送消息！');
			return;
		}
		var id=records[0].data['message_id'];
		var requestConfig = {
			clientValidation : true,
			url : 'message/cancelScheduledMessageAction.action',
			params : {id : id},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>取消成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				me.getMessageRecordStore().load();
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
		}
		Ext.Ajax.request(requestConfig);
	},
	afterrender : function(mainForm){
		var me = this;
		me.getDeptEmployeeStore().load({callback: function(){
			//这一步位置应该引起注意
			mainForm.items.add(Ext.widget("employeeform"));
			Ext.getCmp('xydy-03-08-allCheck').on('change',me.checkAll,me);
			Ext.getCmp('xydy-03-08-allInvert').on('change',me.checkInvert,me);
			me.fillModuleForm(me.getDeptEmployeeStore().getRootNode(), Ext.getCmp('employeePanel'), 5);
			mainForm.doLayout();
		}});
	},
	fillModuleForm : function(rootNode, panel, columns){
		var me = this;
		var hasChildModules = new Array();
		var noChildModules = new Array();
		for(var i=0; i<rootNode.childNodes.length; i=i+1){
			var child = rootNode.getChildAt(i);
			var spaceCols = child.getDepth()-1;
			if(child.get('leaf')){
		        noChildModules.push(child);
			} else {
				hasChildModules.push(child);
			}
		}
		//子节点
		for(var j=0; j<noChildModules.length; j=j+1){
			if(spaceCols > 0){
				panel.items.add(Ext.create('Ext.Component',{colspan: spaceCols,width:80,cellCls: 'module-cell'}));
			}
			for(var k=0; k<columns-spaceCols; k=k+1,j=j+1){
				if(j>=noChildModules.length){
					break;
				}
				var parentId = noChildModules[j].get('parent_id')
				parentId = Ext.isEmpty(parentId) ? '' : 'employeeBox_'+ parentId;
				panel.items.add(Ext.create('Ext.form.field.Checkbox',{
					name: 'employees',
					id: 'employeeBox_'+ noChildModules[j].get('contact_weichat_no'),
					parent: parentId,
					children: [],
					boxLabel: noChildModules[j].get('name'),
					inputValue: noChildModules[j].get('name')+"("+noChildModules[j].get('contact_weichat_no')+")",
					cellCls: 'module-cell',
					listeners: { change: me.handleChange }
				}));
			}
			j=j-1;
		}
		if(noChildModules.length%(columns-spaceCols) > 0){
			panel.items.add(Ext.create('Ext.Component',{colspan: (columns-(noChildModules.length%(columns-spaceCols))-spaceCols),width:80,cellCls: 'module-cell'}));
		}
		//父节点
		for(var k=0; k<hasChildModules.length; k=k+1){
			if(spaceCols > 0){
				panel.items.add(Ext.create('Ext.Component',{colspan: spaceCols,width:80,cellCls: 'module-cell'+(spaceCols+1)}));
			}
			
			var parentId = hasChildModules[k].get('parent_id')
			parentId = Ext.isEmpty(parentId) ? '' : 'employeeBox_'+ parentId;
			
			var childrenId = new Array();
			for(var i=0; i<hasChildModules[k].childNodes.length; i=i+1){
				childrenId.push('employeeBox_'+ hasChildModules[k].getChildAt(i).get('contact_weichat_no'));
			}
			panel.items.add(Ext.create('Ext.form.field.Checkbox',{
				colspan: (columns-spaceCols),
				//name: 'employees',
				id: 'employeeBox_'+ hasChildModules[k].get('contact_weichat_no'),
				parent: parentId,
				children: childrenId, 
				boxLabel: hasChildModules[k].get('name'),
				inputValue: hasChildModules[k].get('contact_weichat_no'),
				cellCls: 'module-cell'+(spaceCols+1),
				listeners: { change: me.handleChange }
			}));
			me.fillModuleForm(hasChildModules[k], panel, columns);
		}		
	},
	// 全选
	checkAll:function checkAll(checkbox, newValue, oldValue){
		var moduleBoxs = checkbox.up('form').query('checkbox[name="employees"]');
		if(newValue){
			Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
				checkbox.setRawValue(true);
				checkbox.lastValue = checkbox.checked;
			});
		} else {
			Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
				checkbox.setRawValue(false);
				checkbox.lastValue = checkbox.checked;
			});
		}
	},
	// 反选
	checkInvert:function (checkbox, newValue, oldValue){
		var moduleBoxs = checkbox.up('form').query('checkbox[name="employees"]');
		Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
			checkbox.setRawValue(!checkbox.checked);
			checkbox.lastValue = checkbox.checked;
		});
		var form = Ext.getCmp('xtEmployeeForm');
		var allCheck = form.getForm().findField('xydy-03-08-allCheck');
		if(form.query('checkbox[name=employees][checked=false]').length == 0){
			allCheck.setRawValue(true);
			allCheck.lastValue = allCheck.checked;
		}else{
			allCheck.setRawValue(false);
			allCheck.lastValue = allCheck.checked;
		}
	},
	// 处理权限选择框值变化事件
	handleChange:function (checkbox, newValue, oldValue){
		if(newValue){
			if(!Ext.isEmpty(checkbox.parent)){
				Ext.getCmp(checkbox.parent).setValue(true);
			}
			var flag = false;
			for(var i=0; i<checkbox.children.length; i=i+1){
				if(Ext.getCmp(checkbox.children[i]).getValue()){
					flag = true;
					break;
				}
			}
			if(!flag){
				for(var i=0; i<checkbox.children.length; i=i+1){
					Ext.getCmp(checkbox.children[i]).setValue(true);
				}
			}
		}else{
			for(var i=0; i<checkbox.children.length; i=i+1){
				Ext.getCmp(checkbox.children[i]).setValue(false);
			}
		}
		var form = Ext.getCmp('xtEmployeeForm');
		var allCheck = form.getForm().findField('xydy-03-08-allCheck');
		if(form.query('checkbox[name=employees][checked=false]').length == 0){
			allCheck.setRawValue(true);
			allCheck.lastValue = allCheck.checked;
		}else{
			allCheck.setRawValue(false);
			allCheck.lastValue = allCheck.checked;
		}
	}
});