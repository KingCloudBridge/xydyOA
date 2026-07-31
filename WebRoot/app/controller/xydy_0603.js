Ext.define('XYDYOA.controller.xydy_0603',{
	extend: 'Ext.app.Controller',
	views: ['medicine.DictYhPartTypeList','medicine.EditDictYhPartType','medicine.YhPartNameList'],
	stores: ['DictYhPartType','DictYhPartinfo'],
	models: ['DictYhPartType','DictYhPartinfo'],
	refs: [{
		ref: "dictYhPartTypeList",
		selector: "dictyhparttypelist"
	},{
		ref: "yhPartNameList",
		selector: "yhpartnamelist"
	}],
	init: function(currModulePage){
		var me = this;
		currModulePage.add(Ext.widget('dictyhparttypelist'));
		currModulePage.add(Ext.widget('yhpartnamelist'));
		me.view = Ext.widget('editdictyhparttype');
		me.getDictYhPartTypeList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getDictYhPartTypeList().down('button[action=add]').on('click',me.add,me);
		me.getDictYhPartTypeList().down('button[action=update]').on('click',me.update,me);
		me.getDictYhPartTypeList().down('button[action=del]').on('click',me.del,me);
		me.getDictYhPartTypeList().on('itemdblclick',me.loadview,me);
		me.getDictYhPartTypeList().down('button[action=query]').on('click',me.query,me);
		me.getDictYhPartTypeList().down('button[action=reset]').on('click',me.reset,me);

		me.getYhPartNameList().on('itemclick',me.loadyhparttype,me);
		me.getYhPartNameList().down('button[action=refresh]').on('click',me.refresh,me);
		
		me.view.down('button[action=save]').on('click',me.save,me);
		me.view.down('textfield[name=part_subtype]').on('blur',me.createPYCode,me);
		this.control({
		})
			
	},
		//刷新
		refresh: function(button) {
			var me = this;
//			me.getDictYhPartTypeStore().load();
//			me.getDictYhPartinfoStore().load();
			me.query();
		},
		//查询
		query: function(button) {
			var me = this;
//			var part_type = me.getYhPartNameList().getSelectionModel().getLastSelected().data.part_type;
			if (Ext.isEmpty(me.getYhPartNameList().getSelectionModel().getLastSelected())){
				part_type = '';
			}
			me.getDictYhPartTypeStore().on('beforeload',function(store,options){
				var part_list = {"part_dm":me.getDictYhPartTypeList().down('textfield[name=part_dm]').getValue(),
								"part_type":part_type};
				var new_params = { jsonString : Ext.JSON.encode(part_list)};
				Ext.apply(store.proxy.extraParams, new_params);
			})
			 me.getDictYhPartTypeStore().loadPage(1);
		},
		//重置
		reset: function(button){
			var me = this;
			me.getDictYhPartTypeList().down('textfield[name=part_dm]').reset();
		},
		//添加
		add: function(button) {
			var me = this;
			me.view.setTitle('<span class="commoncss">添加零件规格明细</span>');
			me.view.saveOrUpdate = '0';
			me.view.down('form').form.reset();
			var namerecord = me.getYhPartNameList().getSelectionModel().getLastSelected();
			if (Ext.isEmpty(namerecord)) {
				Ext.Msg.alert('提示','请先选择左侧的零件');
				return;
			}
			var part_type = me.getYhPartNameList().getSelectionModel().getLastSelected().data.part_type;
			me.view.down('textfield[name=part_type]').setValue(part_type);
			me.view.down('textfield[name=part_subtype]').setReadOnly(false);
			me.view.down('textfield[name=part_subtype]').setFieldStyle('color:black;background:white;');
			me.view.show();
		},
		//修改
		update: function(button) {
			var me = this;
			me.view.setTitle('<span class="commoncss">修改零件规格明细</span>');
			record = me.getDictYhPartTypeList().getSelectionModel().getLastSelected();
			if(Ext.isEmpty(record)){
				Ext.Msg.alert('提示','请选择要修改的数据！');
				return;
			}
			me.view.saveOrupdate = '1';
			me.view.down('form').loadRecord(record);
			me.view.down('textfield[name=part_subtype]').setReadOnly(true);
			me.view.down('textfield[name=part_subtype]').setFieldStyle('color:black;background:transparent;');
			me.view.show();
		},
		//双击打开
		loadview: function(grid,record) {
			var me = this;
			me.view.setTitle('<span class="commoncss">修改零件规格明细</span>');
			me.view.saveOrUpdate = '1';
			me.view.down('form').loadRecord(record);
			me.view.down('textfield[name=part_subtype]').setReadOnly(true);
			me.view.down('textfield[name=part_subtype]').setFieldStyle('color:black;background:transparent;');
			me.view.show();
		},
		//保存
		save: function(button) {
			var me = this, win = button.up('window');
			form = win.down('form');
			var data = form.getValues();
			var jsonData = Ext.JSON.encode(data);
			form.getForm().submit({
				clientValidation: true,
				url: (win.saveOrUpdate=='1')?'medicine/updateyhparttypeAction.action':'medicine/saveyhparttypeAction.action',
				params: {
					jsonString: jsonData
				},
			method: 'POST',
			waitMsg: '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				var sign = "<span style='color:green;font-weight:bold;'>保存成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				win.close();
				me.getDictYhPartTypeStore().load();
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
			var me = this, records = me.getDictYhPartTypeList().getSelectionModel().getSelection();
			if (Ext.isEmpty(records)){
				Ext.msg.alert('提示','请选择要删除的数据！');
				return;
			}
			var data = records[0].data;
			var jsonData = Ext.JSON.encode(data);
			if (Ext.Msg.confirm('提示', '确定你选择的(零件规格代码：'+records[0].get('part_subtype')+')数据要删除吗？', function(btn) { if (btn == 'yes') {
				var requestConfig = {
				clientValidation : true,
				url : 'medicine/delyhparttypeAction.action',
				params : {jsonString : jsonData},
				method : 'POST',
				callback : function(options, success, response) {
					if (success == true) {
						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
//						getDictYhDruginfoStore().load();
						me.getDictYhPartTypeStore().remove(records);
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
		//单击打开零件类型
		loadyhparttype: function(frid,record) {
			var me = this;
			var part_list = {"part_type":record.get('part_type')};
			
			me.getDictYhPartTypeStore().on('beforeload',function(store,options) {
			 var new_params = { jsonString : Ext.JSON.encode(part_list)};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
	    me.getDictYhPartTypeStore().loadPage(1);
		},
		//生成拼音code
		createPYCode:function(){
		var me = this;
		var namestr=me.view.down('textfield[name=part_subtype]').getValue();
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
	}
	
})