Ext.define('XYDYOA.controller.xydy_0823', {
	extend : 'Ext.app.Controller',
	views : ['cassette.FeeCasList','cassette.YhCassetteInvoiceNotice','cassette.YhFee'],
	stores : ['FeeCas'],
	models : ['FeeCas'],
	requires : [ 'XYDYOA.store.AgencyData' ],
	refs : [{
				ref : "feeCasList",
				selector : "feecaslist"
			},{
				ref : "YhCassetteInvoiceNotice",
				selector : "yhcassetteinvoicenotice"
			},{
				ref : "YhFee",
				selector : "yhfee"
			}],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('feecaslist'));
		
		me.noticeView = Ext.widget('yhcassetteinvoicenotice');
		me.feeView = Ext.widget('yhfee');
		
		me.getFeeCasList().down('button[action=query]').on('click',me.refresh,me);
		//开票弹出界面
		me.getFeeCasList().down('button[action=kaipiao]').on('click',me.kaipiao,me);
		//确定开票
		me.noticeView.down('button[action=submit]').on('click',me.confirmkaipiao,me);
		//开票取消
		me.getFeeCasList().down('button[action=cancleBill]').on('click',me.cancleBill,me);
		//导出
		me.getFeeCasList().down('button[action=exportt]').on('click',me.exportt,me);
		//回款弹出界面
		me.getFeeCasList().down('button[action=remit]').on('click',me.remit,me);
		//回款确认
		me.feeView.down('button[action=submit]').on('click',me.confirmRemit,me);
		
		//
		me.feeView.down('checkbox[name=selectType]').on('afterrender',me.afterrender,me);
		
		//双击查看开票信息
		me.getFeeCasList().on('itemdblclick',me.loadRecordForm,me);
		
		//回款撤销
		me.getFeeCasList().down('button[action=cancleRemit]').on('click',me.cancleRemit,me);
		me.getFeeCasStore().on('load',me.loadStore,me);
		this.control({});
	},
	
	loadRecordForm : function(grid, record) {
		var me = this;
		//me.noticeView.saveOrUpdate = '1';
		me.noticeView.down('form').loadRecord(record);
		//确定开票
		me.noticeView.down('button[action=submit]').setVisible(false);
		me.noticeView.show();
	},
	//
	afterrender : function(obj){
		var me = this;
		obj.getEl().dom.onclick = function(){
            var selectType= me.feeView.down('checkbox[name=selectType]').checked;
            if(selectType){
            	me.feeView.down('textfield[name=claim_id]').setValue('-1');
            	me.feeView.down('textfield[name=claim_id]').setReadOnly(true);
            	me.feeView.down('textfield[name=payer]').setValue('无');
            }
        };
	},
	//主store回调函数
	loadStore : function(store,records,successful){
		var me = this;
		if(successful){
	    	if(store.getTotalCount()>0){
	    		
	    	}else{
	    		Ext.Msg.alert('提示', '未查到相关数据！');
	    	}
		}else{
			 Ext.Msg.alert('提示', '数据加载失败！');
		}
	},
	refresh : function(button) {
		var me=this;
		var submitValue = me.getFeeCasList().down('form').getValues();
		var jsonData = Ext.JSON.encode(submitValue);
		me.getFeeCasStore().on('beforeload', function (store, options) {
	        var new_params = {jsonString: jsonData};
	        Ext.apply(store.proxy.extraParams, new_params);
	    });
		me.getFeeCasStore().load();
	},
	kaipiao:function(){
		var me = this,record = me.getFeeCasList().getSelectionModel().getSelection();
        if(record.length == 0){
            Ext.MessageBox.show({title:"提示",msg:"请先选择您要操作的行!"});
            return;
        }else{
            var req_ids = "";
            var item_ids = "";
            var json = [];
            for(var i = 0; i < record.length; i++){
            	var invoice_id = record[i].get("invoice_id");
            	if(invoice_id!=''&&invoice_id!=null&&invoice_id!=undefined){
            		Ext.MessageBox.show({title:"提示",msg:"已经开票!"});
                    return;
            	}
            	var row = {};
            	row.req_id = record[i].get("req_id");
                row.item_id = record[i].get("item_id");
                json.push(row);
            }
    		var r = me.getFeeCasList().getSelectionModel().getLastSelected();
    		
    		var claim_id = r.get('claim_id');
    		var payer = r.get('payer');
    		var order_no = r.get('order_no');
    		var final_user = r.get('agency_name');
    		var json  = Ext.JSON.encode(json);
    		me.noticeView.down('textfield[name=invoice_no]').setValue(claim_id);
    		me.noticeView.down('textfield[name=payer]').setValue(payer);
    		me.noticeView.down('textfield[name=order_no]').setValue(order_no);
    		me.noticeView.down('textfield[name=final_user]').setValue(final_user);
    		me.noticeView.down('hiddenfield[name=ids]').setValue(json);
    		me.noticeView.down('button[action=submit]').setVisible(true);
    		me.noticeView.show();
        }
	},
	//确认开票信息
	confirmkaipiao : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url : 'cassette/saveCasInvoiceNoticeAction.action',
			params: {
				jsonString:jsonData
			},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				me.getFeeCasStore().load();
				win.close();
				me.noticeView.down('textfield[name=invoice_no]').setValue('');
	    		me.noticeView.down('textfield[name=payer]').setValue('');
				me.noticeView.down('textfield[name=order_no]').setValue('');
				me.noticeView.down('textfield[name=final_user]').setValue('');
				me.noticeView.down('hiddenfield[name=ids]').setValue('');
				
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
	//取消开票信息
	cancleBill : function(button){
		var me = this,record = me.getFeeCasList().getSelectionModel().getLastSelected();
		if (Ext.Msg.confirm('提示', '确定要撤销开票吗   ？', function(btn) { 
			if (btn == 'yes') {
				if(!Ext.isEmpty(record)){
					var invoiceId = record.get('invoice_id');
					Ext.Ajax.request({
						url : 'cassette/cancleCasInvoiceNoticeAction.action',
						params : {invoiceId : invoiceId},
						callback: function(action, success, response){
							if(success){
								me.getFeeCasStore().load();
							}else{
								Ext.Msg.alert('提示', '开票撤销失败！');
							}
						}	
					});
				}
		}}));
	},
	//确认回款
	remit:function(){
		var me = this,record = me.getFeeCasList().getSelectionModel().getSelection();
        if(record.length == 0){
            Ext.MessageBox.show({
                title:"提示",
                msg:"请先选择您要操作的行!"
            })
            return;
        }else{
            var req_ids = "";
            var item_ids = "";
            var json = [];
            for(var i = 0; i < record.length; i++){
            	var claim_id = record[i].get("claim_id");
            	if(claim_id!=''&&claim_id!=null&&claim_id!=undefined){
            		Ext.MessageBox.show({title:"提示",msg:"回款已经确认!"});
                    return;
            	}
            	var row = {};
            	row.req_id = record[i].get("req_id");
                row.item_id = record[i].get("item_id");
                json.push(row);
            }
    		var r = me.getFeeCasList().getSelectionModel().getLastSelected();
    		var json  = Ext.JSON.encode(json);
    		me.feeView.down('hiddenfield[name=ids]').setValue(json);
    		me.feeView.show();
        }
	},
	//回款确认
	confirmRemit : function(button){
		var me = this,win = button.up('window'), 
		form = win.down('form');
		var data = form.getValues();
		delete data['selectType'];
		var jsonData = Ext.JSON.encode(data);
		form.getForm().submit({
			clientValidation: true,
			url : 'cassette/confirmAcctAction.action',
			params: {
				jsonString:jsonData
			},
			method : 'POST',
			waitMsg : '数 据 载 入 中.......',
			successProperty : 'success',
			success : function(form, action) {
				me.getFeeCasStore().load();
				win.close();
				me.feeView.down('textfield[name=claim_id]').setValue('');
				me.feeView.down('textfield[name=payer]').setValue('');
				me.feeView.down('hiddenfield[name=ids]').setValue('');
				me.feeView.down('textfield[name=claim_id]').setReadOnly(false);
				me.feeView.down('checkbox[name=selectType]').setValue(false);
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
	//取消回款
	cancleRemit : function(button){
		var me = this,record = me.getFeeCasList().getSelectionModel().getLastSelected();
		if (Ext.Msg.confirm('提示', '确定要撤销回款吗   ？', function(btn) { 
			if (btn == 'yes') {
				if(!Ext.isEmpty(record)){
					var claimId = record.get('claim_id');
					Ext.Ajax.request({
						url : 'cassette/cancleAcctAction.action',
						params : {claimId : claimId},
						callback: function(action, success, response){
							if(success){
								me.getFeeCasStore().load();
							}else{
								Ext.Msg.alert('提示', '回款撤销失败！');
							}
						}	
					});
				}
		}}));
	},
	exportt : function(button) {
		var me = this;
		if(me.getFeeCasStore().totalCount == 0){
			Ext.Msg.alert('提示', '记录为空');
			return;
		}
		var submitValue = me.getFeeCasList().down('form').getValues();
		var json = Ext.JSON.encode(submitValue);
		var fileTitle = encodeURI(encodeURI('付费药盒明细记录'));
		var url = "cassette/exportExcelFeeYHAction.action?";
		var para = "id="+fileTitle+"&jsonString=" + json;
		window.open("../xydyOA/" + url + para, "_blank");
	}
});