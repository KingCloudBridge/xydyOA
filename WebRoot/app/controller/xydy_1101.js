Ext.define('XYDYOA.controller.xydy_1101', {
    extend : 'Ext.app.Controller',
    views : ['product.DictCPPartList',
             'product.DictCPPartEdit',
             'product.DictCPPartDetail',
             'product.DictCPPartSupplierEdit' // 新增此行
],
             
    stores : ['CPSupplier',
              'CPPart',
              'CPPartSupplier'],
    models : ['CPSupplier',
              'CPPart',
              'CPPartSupplier'],
    requires: [],
    refs : [{
        ref : "dictCPPartList",
        selector : "dictcppartlist"
    },
    {
        ref: 'dictCPPartEdit',
        selector: 'dictcppartedit'
    }],
    init : function(currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('dictcppartlist'));

        me.getDictCPPartList().down('button[action=refresh]').on('click', me.refresh, me);
        me.getDictCPPartList().down('button[action=query]').on('click', me.query, me);
        me.getDictCPPartList().down('button[action=reset]').on('click', me.reset, me);

        // ========== 我帮你加的：添加、修改、删除 按钮监听 ==========
        me.getDictCPPartList().down('button[action=add]').on('click', me.add, me);
        me.getDictCPPartList().down('button[action=update]').on('click', me.update, me);
        me.getDictCPPartList().down('button[action=del]').on('click', me.del, me);
        
        this.control({
            'dictcppartedit button[action=save]': {
                click: me.save
            },
            'dictcppartlist button[action=detail]': {
                click: me.openPartDetail
            },
            // 详情弹窗供应商操作按钮监听
            'dictcppartdetail #partSupplierGrid button[action=addPartSupplier]': {
                click: me.addPartSupplier
            },
            'dictcppartdetail #partSupplierGrid button[action=editPartSupplier]': {
                click: me.editPartSupplier
            },
            'dictcppartdetail #partSupplierGrid button[action=delPartSupplier]': {
                click: me.delPartSupplier
            },
            // 供应商关联编辑窗口保存按钮
            'dictcppartsupplieredit button[action=savePartSupplier]': {
                click: me.savePartSupplier
            }
        });
        },

    query: function (button) {
        var me = this;
        var form = me.getDictCPPartList().down('form').getForm();
        var values = form.getValues();

        me.getCPPartStore().load({
            params: {
                jsonString: Ext.JSON.encode(values)
            }
        });
    },

    reset: function (button) {
        var me = this;
        me.getDictCPPartList().down('form').getForm().reset();
        me.refresh();
    },

    refresh: function (button) {
        var me = this;
        me.getDictCPPartList().down('form').getForm().reset();
        me.getCPPartStore().load();
    },

    // ====================== 【添加零件】打开窗口 ======================
    add : function(button) {
        var me = this;
        var win = Ext.create('XYDYOA.view.product.DictCPPartEdit');
        win.setTitle('添加零件信息');
        win.saveOrUpdate = 'add';
        win.show();
    },

    // ====================== 【修改零件】 ======================
    update : function(button) {
        var me = this;
        var grid = me.getDictCPPartList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length != 1){
            Ext.Msg.alert('提示','请选择一条记录进行修改！');
            return;
        }

        var win = Ext.create('XYDYOA.view.product.DictCPPartEdit');
        win.setTitle('修改零件信息');
        win.saveOrUpdate = 'update';
        win.down('form').loadRecord(records[0]);
        win.show();
    },

 // ====================== 【删除零件】 ======================
    del : function(button) {
        var me = this;
        var grid = me.getDictCPPartList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length == 0){
            Ext.Msg.alert('提示','请至少选择一条记录！');
            return;
        }

        Ext.Msg.confirm('提示','确定要删除选中的记录吗？',function(btn){
            if(btn == 'yes'){
                var partId = records[0].get("part_id");
                
                Ext.Ajax.request({
                    url: 'product/delCPPartAction.action',
                    method: 'POST',
                    params: {
                        "cppart.part_id": partId
                    },
                    success: function(response){
                        var result = Ext.decode(response.responseText);
                        if(result.success){
                            Ext.Msg.alert('提示','删除成功！');
                            me.getDictCPPartList().getStore().load();
                            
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

 // ====================== 【保存零件】 ======================
    save : function(button) {
        var me = this;
        var win = button.up('window');
        var form = win.down('form').getForm();
        var store = me.getCPPartStore();

        // 校验表单
        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请填写必填项！');
            return;
        }

        // 获取表单数据
        var values = form.getValues();

        // 发起 AJAX 请求 → 后台保存
        Ext.Ajax.request({
            url: 'product/saveCPPartAction.action',
            method: 'POST',
            params: {
                jsonString: Ext.encode(values)
            },
            success: function (response) {
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    Ext.Msg.alert('提示', '保存成功！');
                    win.close();
                    me.getCPPartStore().load();; // 刷新列表
                } else {
                    Ext.Msg.alert('提示', result.msg || '保存失败！');
                }
            },
            failure: function () {
                Ext.Msg.alert('提示', '网络异常，保存失败！');
            }
        });
    },
    openPartDetail: function(btn) {
        var me = this;
        var grid = me.getDictCPPartList();
        var records = grid.getSelectionModel().getSelection();

        if (records.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条零件记录');
            return;
        }
        var rec = records[0];
        var partId = rec.get('part_id');

        var detailWin = Ext.create('XYDYOA.view.product.DictCPPartDetail');
        detailWin.partId = partId;

        // 填充零件基础信息
        var baseForm = detailWin.down('#partBaseForm').getForm();
        baseForm.loadRecord(rec);

        // 绑定Store并传参加载
        var supplierGrid = detailWin.down('#partSupplierGrid');
        var supplierStore = me.getCPPartSupplierStore();
        supplierGrid.bindStore(supplierStore);

        // 携带partId请求后端
        supplierStore.load({
            params: {
                partId: partId,
                start: 0,
                limit: XYDYOA.tinyCfg.pageSize
            }
        });

        detailWin.show();
    },
    /** 新增供应商关联 */
    addPartSupplier: function (btn) {
        var me = this;
        var grid = btn.up('#partSupplierGrid');
        var detailWin = grid.up('dictcppartdetail');
        var currPartId = detailWin.partId;

        // 关键：获取供应商全局Store，清空过滤，恢复全部数据
        var supplierStore = me.getCPSupplierStore();
        supplierStore.clearFilter();

        var editWin = Ext.create('XYDYOA.view.product.DictCPPartSupplierEdit');
        editWin.setTitle('新增供应商关联');
        editWin.operType = 'add';
        
        editWin.down('form').getForm().setValues({
            part_id: currPartId
        });
        editWin.show();
        
    },
    /** 编辑已有供应商关联 */
    editPartSupplier: function (btn) {
        var me = this;
        var grid = btn.up('#partSupplierGrid');
        var selModel = grid.getSelectionModel();
        var records = selModel.getSelection();

        if (records.length !== 1) {
            Ext.Msg.alert('提示', '请选中一条供应商关联记录！');
            return;
        }
        var rec = records[0];

        // 清空上次搜索过滤
        var supplierStore = me.getCPSupplierStore();
        supplierStore.clearFilter();

        var editWin = Ext.create('XYDYOA.view.product.DictCPPartSupplierEdit');
        editWin.setTitle('编辑供应商关联');
        editWin.operType = 'edit';
        editWin.down('form').loadRecord(rec);
        editWin.show();
    },
    /** 删除供应商关联 */
    delPartSupplier: function (btn) {
        var me = this;
        // 仅在点击时临时拿一次grid，不长期缓存
        var grid = btn.up('#partSupplierGrid');
        var selModel = grid.getSelectionModel();
        var records = selModel.getSelection();

        if (records.length === 0) {
            Ext.Msg.alert('提示', '请选择需要删除的记录！');
            return;
        }
        var psId = records[0].get('ps_id');

        Ext.Msg.confirm('确认删除', '确定移除该供应商关联？', function (opt) {
            if (opt !== 'yes') return;

            Ext.Ajax.request({
                url: 'product/delCPPartSupplierAction.action',
                method: 'POST',
                params: { psId: psId },
                success: function (res) {
                    var result = Ext.decode(res.responseText);
                    if (result.success) {
                        // 回调内重新查找表格，不使用外层grid变量
                        var targetGrid = Ext.ComponentQuery.query('#partSupplierGrid')[0];
                        // 双重判断：表格存在+已渲染
                        if (targetGrid && targetGrid.rendered) {
                            var store = targetGrid.getStore();
                            // 再判断store有效
                            if (store) {
                                // 手动重传partId，不用reload
                                var partId = targetGrid.up('dictcppartdetail').partId;
                                store.load({
                                    params: {
                                        partId: partId,
                                        start: 0,
                                        limit: XYDYOA.tinyCfg.pageSize
                                    }
                                });
                            }
                        }
                        Ext.Msg.alert('提示', '删除成功');
                    } else {
                        Ext.Msg.alert('提示', '删除失败：' + (result.msg || '未知错误'));
                    }
                },
                failure: function () {
                    Ext.Msg.alert('提示', '网络请求异常，删除失败');
                }
            });
        });
    },

    /** 新增/编辑共用保存方法（已修改为和删除弹窗完全一致模式） */
    savePartSupplier: function (btn) {
        var me = this;
        var win = btn.up('dictcppartsupplieredit');
        var form = win.down('form').getForm();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请补全所有必填项！');
            return;
        }
        var formData = form.getValues();

        Ext.Ajax.request({
            url: 'product/saveCPPartSupplierAction.action',
            method: 'POST',
            params: {
                jsonString: Ext.encode(formData)
            },
            success: function (resp) {
                var res = Ext.decode(resp.responseText);
                if (res.success) {
                    // 第一步：关闭编辑窗口
                    win.close();
                    // 第二步：刷新表格数据
                    var targetGrid = Ext.ComponentQuery.query('#partSupplierGrid')[0];
                    if (targetGrid && targetGrid.rendered) {
                        var store = targetGrid.getStore();
                        if (store) {
                            var partId = targetGrid.up('dictcppartdetail').partId;
                            store.load({
                                params: {
                                    partId: partId,
                                    start: 0,
                                    limit: XYDYOA.tinyCfg.pageSize
                                }
                            });
                        }
                    }
                    // 第三步：延迟100毫秒弹出提示，等窗口DOM彻底销毁，不会被遮挡
                    Ext.defer(function(){
                        Ext.Msg.alert('操作成功', win.operType === 'add' ? '新增成功' : '修改成功');
                    }, 100);
                } else {
                    Ext.Msg.alert('失败', res.msg || '保存失败');
                }
            },
            failure: function () {
                Ext.Msg.alert('提示', '网络请求异常');
            }
        });
    }
    
});