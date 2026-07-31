Ext.define('XYDYOA.controller.xydy_1103', {
    extend : 'Ext.app.Controller',
    views : ['product.DictCPSupplierList',
             'product.DictCPSupplierEdit'],
    stores : ['CPSupplier'],
    models : ['CPSupplier'],
    requires: [],
    refs : [{
        ref : "dictCPSupplierList",
        selector : "dictcpsupplierlist"
    },
    {
        ref: 'dictCPSupplierEdit',
        selector: 'dictcpsupplieredit'
    }],
    init : function(currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('dictcpsupplierlist'));

        me.getDictCPSupplierList().down('button[action=refresh]').on('click', me.refresh, me);
        me.getDictCPSupplierList().down('button[action=query]').on('click', me.query, me);
        me.getDictCPSupplierList().down('button[action=reset]').on('click', me.reset, me);

        me.getDictCPSupplierList().down('button[action=add]').on('click', me.add, me);
        me.getDictCPSupplierList().down('button[action=update]').on('click', me.update, me);
        me.getDictCPSupplierList().down('button[action=del]').on('click', me.del, me);
        
        this.control({
            'dictcpsupplieredit button[action=save]': {
                click: me.save
            }
        });
    },

    query: function (button) {
        var me = this;
        var form = me.getDictCPSupplierList().down('form').getForm();
        var values = form.getValues();

        me.getCPSupplierStore().load({
            params: {
                jsonString: Ext.JSON.encode(values)
            }
        });
    },

    reset: function (button) {
        var me = this;
        me.getDictCPSupplierList().down('form').getForm().reset();
        me.refresh();
    },

    refresh: function (button) {
        var me = this;
        me.getDictCPSupplierList().down('form').getForm().reset();
        me.getCPSupplierStore().load();
    },

    add : function(button) {
        var me = this;
        var win = Ext.create('XYDYOA.view.product.DictCPSupplierEdit');
        win.setTitle('添加供应商信息');
        win.saveOrUpdate = 'add';
        win.show();
    },

    update : function(button) {
        var me = this;
        var grid = me.getDictCPSupplierList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length != 1){
            Ext.Msg.alert('提示','请选择一条记录进行修改！');
            return;
        }

        var win = Ext.create('XYDYOA.view.product.DictCPSupplierEdit');
        win.setTitle('修改供应商信息');
        win.saveOrUpdate = 'update';

        // 只需要对 status 做类型转换
        records[0].set('status', String(records[0].get('status')));

        win.down('form').loadRecord(records[0]);
        win.show();
    },

    del : function(button) {
        var me = this;
        var grid = me.getDictCPSupplierList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length == 0){
            Ext.Msg.alert('提示','请至少选择一条记录！');
            return;
        }

        Ext.Msg.confirm('提示','确定要删除选中的记录吗？',function(btn){
            if(btn == 'yes'){
                var supplierId = records[0].get("supplier_id");
                
                Ext.Ajax.request({
                    url: 'product/delCPSupplierAction.action',
                    method: 'POST',
                    params: {
                        "cpsupplier.supplier_id": supplierId
                    },
                    success: function(response){
                        var result = Ext.decode(response.responseText);
                        if(result.success){
                            Ext.Msg.alert('提示','删除成功！');
                            me.getDictCPSupplierList().getStore().load();
                        }else{
                            Ext.Msg.alert('提示','删除失败！');
                        }
                    },
                    failure: function(){
                        Ext.Msg.alert('提示','网络异常！');
                    }
                });
            }
        });
    },

    save : function(button) {
        var me = this;
        var win = button.up('window');
        var form = win.down('form').getForm();
        var store = me.getCPSupplierStore();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请填写必填项！');
            return;
        }

        var values = form.getValues();

        Ext.Ajax.request({
            url: 'product/saveCPSupplierAction.action',
            method: 'POST',
            params: {
                jsonString: Ext.encode(values)
            },
            success: function (response) {
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    Ext.Msg.alert('提示', '保存成功！');
                    win.close();
                    me.getCPSupplierStore().load();
                } else {
                    Ext.Msg.alert('提示', result.msg || '保存失败！');
                }
            },
            failure: function () {
                Ext.Msg.alert('提示', '网络异常，保存失败！');
            }
        });
    }
});