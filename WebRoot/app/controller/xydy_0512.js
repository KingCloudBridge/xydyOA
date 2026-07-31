Ext.define('XYDYOA.controller.xydy_0512',{
	extend: 'Ext.app.Controller',
	views : ['dict.DictEventList','dict.EditDictEvent'],
	stores: ['DictEvent','Public','InputType','EventData'],
	models: ['DictEvent','Public'],
	refs: [{
		ref: "DictEventList",
		selector: "dicteventlist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dicteventlist'));
		me.view = Ext.widget('editdictevent')
		
		me.getDictEventList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictEventList().down('button[action=addEvent]').on('click',me.add,me);
		me.getDictEventList().down('button[action=updateEvent]').on('click',me.update,me);
		me.getDictEventList().down('button[action=delEvent]').on('click',me.del,me);
		me.getDictEventList().on('itemdblclick',me.loadDictEventForm,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('button[action=add]').on('click',me.addSchema,me);
		me.view.down('button[action=remove]').on('click',me.removeSchema,me);
		
		this.control({});	
	},
	//刷新
	refresh: function(button){
		var me = this;
		me.getDictEventStore().load();
	},
	//添加
	add: function(button){
		var me = this;
		me.view.setTitle('<span class="commoncss">添加事件信息</span>');
		me.view.saveOrUpdate = '0';
		me.view.down('form').form.reset();
		me.view.down('fieldcontainer[name=event_schema]').removeAll();
		me.view.down('textfield[name=code]').setReadOnly(false);
		me.view.show();
	},
	//修改
	update: function(button){
		var me = this;
		record = me.getDictEventList().getSelectionModel().getLastSelected();
		if (Ext.isEmpty(record)) {
					Ext.Msg.alert('提示','请选择要修改的数据！');
					return;
				}
		me.view.setTitle('<span class="commoncss">修改事件信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.buildSchema(record.data.event_schema);
		me.view.down('textfield[name=code]').setReadOnly(true);
		me.view.show();
	},
	//双击打开
	loadDictEventForm: function(frid, record){
		var me = this;
		me.view.setTitle('<span class="commoncss">修改事件信息</span>');
		me.view.saveOrUpdate = '1';
		me.view.down('form').loadRecord(record);
		me.buildSchema(record.data.event_schema);
		me.view.down('textfield[name=code]').setReadOnly(true);
		me.view.show();
	},
	//删除
	del: function(button){
		var me = this,records = me.getDictEventList().getSelectionModel().getSelection();
		if (Ext.isEmpty(records)) {
			Ext.Msg.alert('提示','请选择要删除的数据！');
			return;
		}
		var data = records[0].data;
//		obj.code = records[0].get('code');
		var jsonData = Ext.JSON.encode(data);
		if (Ext.Msg.confirm('提示', '确定你选择的事件(ID:'+records[0].get('code')+')(名称：'+records[0].get('name')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
			var requestConfig = {
				clientValidation : true,
				url : 'zd/delEventTypeAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
						me.getDictEventStore().load();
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
	//保存
	save: function(button){
		var me = this;
		var win = button.up('window');
		var form = win.down('form');
		var data = form.getValues();
		
		//验证重复id
		var code = data['code']; 
		if(code != '')
		{
			var store = me.getEventDataStore();
			var index = store.findExact('code', code);
			if(index != -1)
			{
				code = parseInt(code)+1;
				if(code < 10) code = '000' + code;
				else if(code < 100) code = '00' + code;
				else if(code < 1000) code = '0' + code;
				form.down('textfield[name=code]').setValue(code);
				form.down('textfield[name=code]').focus(true);
				return;
			}
		}
		
		//拼json字符串
		var jsonData='{"code":"CODE","name":"NAME","prj_desc":"PRJDESC","event_schema":"{field:[EVENTSCHEMAARRAY],value:[],count:COUNT}"}';
		var eventschema=',{xtype:\\"XTYPE\\",name:\\"NAME\\",fieldLabel:\\"FIELDLABEL\\"}';
		
		jsonData=jsonData.replace("CODE", data['code']);
		jsonData=jsonData.replace("NAME", data['name']);
		jsonData=jsonData.replace("PRJDESC", data['prj_desc']);
		if(data['fxtype'])
		{
			var itemcount = data['fxtype'].length;
			var schemas='';
			for(var i = 0; i < itemcount; i = i + 1)
			{
				var name = me.createPYCode(data['flabel'][i]);
				if(name == '')
					name = data['flabel'][i];
				schemas += eventschema;
				schemas = schemas.replace("XTYPE", data['fxtype'][i]);
				schemas = schemas.replace("NAME", name+'_'+i);
				schemas = schemas.replace("FIELDLABEL", data['flabel'][i]);
			}
			jsonData=jsonData.replace("EVENTSCHEMAARRAY", schemas.substring(1));
			jsonData=jsonData.replace("COUNT", itemcount);
		}
		else
		{
			jsonData=jsonData.replace("EVENTSCHEMAARRAY", '');
			jsonData=jsonData.replace("COUNT", 0);
		}
		console.log(jsonData);
		
		form.getForm().submit({
			clientValidation : true,
			url : (win.saveOrUpdate=='1')?'zd/updateEventTypeAction.action':'zd/saveEventTypeAction.action',
			params : {jsonString : jsonData},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictEventStore().load();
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
	addSchema : function(button){
		var me = this;
		var win = button.up('window');
		var fc_schema = win.down('fieldcontainer[name=event_schema]');
		
		var field1=new Ext.form.field.ComboBox({
			name:'fxtype',
			labelWidth:0,
			width:'10%',
			valueField : 'code',
			displayField : 'name',
			store : 'InputType',
			editable : false,
			queryMode : 'local',
			allowBlank:false,
			blankText:'不能为空！'
		});
		
		var field2=new Ext.form.field.Text({
			name:'flabel',
			labelWidth:0,
			width:'10%',
			allowBlank:false,
			maxLength : 10,
			blankText:'不能为空！'
		});
		
		var field3=new Ext.form.field.Hidden({
			name:'fname'
		});
		
		
		fc_schema.add(field1);
		fc_schema.add(field2);
		fc_schema.add(field3);
	},
	autoName : function(){
		console.log("event_schema blur");
	},
	removeSchema : function(button){
		var me = this;
		var win = button.up('window');
		var fc_schema = win.down('fieldcontainer[name=event_schema]');
		var itemscount=fc_schema.items.items.length;
		if(itemscount>0)
		{
			for(var i=1;i<=3;i=i+1)
				fc_schema.remove(fc_schema.items.items[itemscount-i]);
		}
	},
	// 创建事件数据表单
	buildSchema : function(schemadataString) {
		var me = this;
		var win=me.view;
		var fc_schema=win.down('fieldcontainer[name=event_schema]');
		fc_schema.removeAll();
		
		if(schemadataString!=null && schemadataString != '')
		{
			var schemadataObject=Ext.JSON.decode(schemadataString);
			var field1;
			var field2;
			var field3;
			for(var i=0;i<schemadataObject.count;i=i+1)
			{
				field1=new Ext.form.field.ComboBox({
					name:'fxtype',
					labelWidth:0,
					width:'10%',
					valueField : 'code',
					displayField : 'name',
					store : 'InputType',
					editable : false,
					queryMode : 'local',
					allowBlank:false,
					blankText:'不能为空！',
					value : schemadataObject.field[i].xtype
				});
				
				field2=new Ext.form.field.Text({
					name:'flabel',
					labelWidth:0,
					width:'10%',
					allowBlank:false,
					blankText:'不能为空！',
					value : schemadataObject.field[i].fieldLabel
				});
				
				field3=new Ext.form.field.Hidden({
					name:'fname',
					value : schemadataObject.field[i].name
				});
				
				fc_schema.add(field1);
				fc_schema.add(field2);
				fc_schema.add(field3);
			}
		}
	},
	createPYCode:function(str){
		var me = this;
		var PY = XYDYOA.tinyCfg.PYCode;
		var len=str.length;
		var codestr='';
		for(var i=0;i<len;i=i+1)
		{
			var tempnamestr=str.substr(i,1);
			var tempcodestr='';
			for(var t in PY)
			{
				if(PY[t].indexOf(tempnamestr)!=-1)
				{
					tempcodestr=t.toLowerCase();
					break;
				}
			}
			codestr+=tempcodestr;
		}
		return codestr;
	}
});