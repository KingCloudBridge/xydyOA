Ext.define('XYDYOA.controller.xydy_1104', {
    extend: 'Ext.app.Controller',
    views: [
        'product.DictCPPurchaseApplyList',
        'product.DictCPPurchaseApplyEdit',
        'product.CPPurchaseApplyDetailEdit'
    ],
    stores: [
        'CPPurchaseApply',
        'CPPurchaseApplyDetail',
        'CPPart',
        'CPSupplier',
        'CPPartSupplier' 
    ],
    models: [
        'CPPurchaseApply',
        'CPPurchaseApplyDetail',
        'CPPart',
        'CPPartSupplier' 
    ],
    refs: [
        { ref: 'purchaseList', selector: 'dictcppurchaseapplylist' }
    ],
    init: function (currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('dictcppurchaseapplylist'));

        // 列表顶部按钮监听
        me.getPurchaseList().down('button[action=refreshPurchaseApply]').on('click', me.refresh, me);
        me.getPurchaseList().down('button[action=queryPurchaseApply]').on('click', me.query, me);
        me.getPurchaseList().down('button[action=resetPurchaseApply]').on('click', me.reset, me);
        me.getPurchaseList().down('button[action=addPurchaseApply]').on('click', me.add, me);
        me.getPurchaseList().down('button[action=editPurchaseApply]').on('click', me.edit, me);
        me.getPurchaseList().down('button[action=delPurchaseApply]').on('click', me.del, me);
        me.getPurchaseList().down('button[action=approvePurchaseApply]').on('click', me.approve, me);

        this.control({
            // 弹窗保存按钮
            'dictcppurchaseapplyedit button[action=savePurchaseApply]': {
                click: me.savePurchaseApply
            },
            // 明细行增删
            'dictcppurchaseapplyedit button[action=addDetailRow]': {
                click: me.addDetailRow
            },
            'dictcppurchaseapplyedit button[action=delDetailRow]': {
                click: me.delDetailRow
            },
            // 新增：明细弹窗确定按钮
            'cppurchaseapplydetailedit button[action=savePartItem]': {
                click: me.savePartItem
            },
            // 新增：从BOM加载
            'dictcppurchaseapplyedit button[action=loadBomToPurchase]': {
                click: me.loadBomToPurchase
            },
            // ========== 新增：零件搜索/重置 ==========
            'cppurchaseapplydetailedit button[action=searchPart]': {
                click: me.searchPart
            },
            'cppurchaseapplydetailedit button[action=resetSearch]': {
                click: me.resetSearch
            }
        });
        // 新增：页面初始化完成自动加载数据
        me.refresh();
    },

    // 查询
    query: function () {
        var me = this;
        var form = me.getPurchaseList().down('form').getForm();
        var params = form.getValues();
        me.getCPPurchaseApplyStore().load({
            params: {
                jsonString: Ext.encode(params)
            }
        });
    },

    // 重置
    reset: function () {
        var me = this;
        me.getPurchaseList().down('form').getForm().reset();
        me.refresh();
    },

    // 刷新列表
    refresh: function () {
        this.getCPPurchaseApplyStore().load();
    },

    // 新增采购申请
    add: function () {
        var win = Ext.create('XYDYOA.view.product.DictCPPurchaseApplyEdit');
        win.operType = 'add';
        
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        detailStore.removeAll();
        
        win.show();
    },
    // 编辑采购申请
    edit: function () {
        var me = this;
        var grid = me.getPurchaseList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条采购申请记录');
            return;
        }
        var record = selRecords[0];
        var win = Ext.create('XYDYOA.view.product.DictCPPurchaseApplyEdit');
        win.operType = 'edit';

        var mainFormPanel = win.down('#mainForm');
        if (!mainFormPanel) {
            Ext.Msg.alert('错误', '窗口内未找到mainForm表单');
            return;
        }
        var form = mainFormPanel.getForm();
        form.loadRecord(record);

        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        detailStore.removeAll();
        detailStore.load({
            params: {
                apply_id: record.get('apply_id')
            },
            callback:function(records,op,success){
                console.log('记录数量', records.length);
                if(records.length>0){
                    console.log('第一条数据', records[0].getData());
                }
                detailGrid.getView().refresh();
            }
        });

        win.show();
    },
    // 删除采购申请
    del: function () {
        var me = this;
        var grid = me.getPurchaseList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length === 0) {
            Ext.Msg.alert('提示', '请选择要删除的数据');
            return;
        }
        if (selRecords.length > 1) {
            Ext.Msg.alert('提示', '请只选择一条记录');
            return;
        }
        
        Ext.Msg.confirm('确认删除', '确定删除选中的采购申请？明细同步删除', function (opt) {
            if (opt !== 'yes') return;
            
            var record = selRecords[0];
            Ext.Ajax.request({
                url: 'product/delCPPurchaseApplyAction.action',
                method: 'POST',
                params: {
                    'cpPurchaseApply.apply_id': record.get('apply_id')
                },
                success: function (resp) {
                    var res = Ext.decode(resp.responseText);
                    if (res.success) {
                        me.refresh();
                        Ext.Msg.alert('提示', '删除成功');
                    } else {
                        Ext.Msg.alert('失败', res.msg || '删除异常');
                    }
                },
                failure: function () {
                    Ext.Msg.alert('提示', '网络请求失败');
                }
            });
        });
    },
    // 审批采购申请
    approve: function () {
        var me = this;
        var grid = me.getPurchaseList();
        var selRecords = grid.getSelectionModel().getSelection();
        
        if (selRecords.length === 0) {
            Ext.Msg.alert('提示', '请选择要审批的数据');
            return;
        }
        if (selRecords.length > 1) {
            Ext.Msg.alert('提示', '请只选择一条记录');
            return;
        }
        
        var record = selRecords[0];
        var status = record.get('apply_status');
        
        if (status === 2 || status === '2') {
            Ext.Msg.alert('提示', '该申请已审批，不可重复审批');
            return;
        }
        
        Ext.Msg.confirm('确认审批', '确定审批选中的采购申请？', function (opt) {
            if (opt !== 'yes') return;
            
            var approveEmpCode = Ext.util.Cookies.get('empSn');
            
            Ext.Ajax.request({
                url: 'product/approveCPPurchaseApplyAction.action',
                method: 'POST',
                params: {
                    apply_id: record.get('apply_id'),
                    approve_emp_code: approveEmpCode
                },
                success: function (resp) {
                    var res = Ext.decode(resp.responseText);
                    var row = res.result[0];
                    var flag = row[0];
                    var msg = row[1];
                    if (flag === 1) {
                        me.refresh();
                        Ext.Msg.alert('提示', msg);
                    } else {
                        Ext.Msg.alert('失败', msg || '审批异常');
                    }
                },
                failure: function () {
                    Ext.Msg.alert('提示', '网络请求失败');
                }
            });
        });
    },
    // 点击添加物料：弹出零件选择编辑弹窗
    addDetailRow: function (btn) {
        var grid = btn.up('#detailGrid');
        var parentWin = btn.up('dictcppurchaseapplyedit');
        var itemWin = Ext.create('XYDYOA.view.product.CPPurchaseApplyDetailEdit');
        itemWin.operType = 'add';
        itemWin.targetGrid = grid;
        itemWin.parentMainWin = parentWin;
        itemWin.show();
    },

    // 删除明细行
    delDetailRow: function (btn) {
        var grid = btn.up('#detailGrid');
        var sel = grid.getSelectionModel().getSelection();
        if (sel.length === 0) {
            Ext.Msg.alert('提示', '请选中明细行');
            return;
        }
        grid.getStore().remove(sel);
    },
    savePurchaseApply: function (btn) {
        var me = this;
        var win = btn.up('dictcppurchaseapplyedit');
        var mainFormPanel = win.down('#mainForm');
        var form = mainFormPanel.getForm();
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请完善主表单必填项');
            return;
        }
        if (detailStore.getCount() <= 0) {
            Ext.Msg.alert('提示', '至少添加一条采购物料明细');
            return;
        }

        var mainData = form.getValues();
        var detailList = [];
        detailStore.each(function (rec) {
            detailList.push(rec.getData(true));
        });

        form.submit({
            url: 'product/saveCPPurchaseApplyAction.action',
            method: 'POST',
            params: {
                operType: win.operType,
                mainJson: Ext.encode(mainData),
                detailJson: Ext.encode(detailList)
            },
            success: function (formObj, action) {
                var res = Ext.decode(action.response.responseText);
                if (res.success) {
                    win.close();
                    me.refresh();
                    Ext.Msg.alert('提示', win.operType === 'add' ? '新增成功' : '修改成功');
                } else {
                    Ext.Msg.alert('保存失败', res.msg || '服务异常');
                }
            },
            failure: function (formObj, action) {
                Ext.Msg.alert('提示', action.response ? action.response.responseText : '网络请求异常');
            }
        });
    },
    // 明细弹窗保存物料
    savePartItem: function (btn) {
        var win = btn.up('cppurchaseapplydetailedit');
        var formPanel = win.down('#itemForm');
        var form = formPanel.getForm();
        var grid = win.targetGrid;
        var store = grid.getStore();
        var parentWin = win.parentMainWin;

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请完善必填零件信息');
            return;
        }

        var vals = form.getValues();
        var mainForm = parentWin.down('#mainForm').getForm();
        vals.apply_id = mainForm.findField('apply_id').getValue() || '';

        var baseTotal = Number(vals.qty || 0) * Number(vals.unit_price || 0);

        var partIdArr = [];
        if (Array.isArray(vals.part_id)) {
            partIdArr = vals.part_id.filter(function (id) {
                return id !== null && id !== "";
            });
        } else if (vals.part_id) {
            partIdArr = [vals.part_id];
        }

        if (partIdArr.length === 0) {
            Ext.Msg.alert('提示', '请选择零件');
            return;
        }

        Ext.each(partIdArr, function (pid) {
            var rowData = Ext.apply({}, vals);
            rowData.part_id = Number(pid);
            rowData.total_price = baseTotal;
            var newRec = Ext.create('XYDYOA.model.CPPurchaseApplyDetail', rowData);
            store.add(newRec);
        });

        win.close();
        Ext.Msg.alert('提示', '物料添加成功，共新增' + partIdArr.length + '条明细');
    },
    // ========== 从BOM加载 ==========
    loadBomToPurchase: function(btn) {
        var win = btn.up('dictcppurchaseapplyedit');
        var bomWin = Ext.create('XYDYOA.view.product.CPBomLoadWindow');
        bomWin.show();
        
        bomWin.on('confirmBomLoad', function(bomWin, values) {
            var productCode = values.product_code;
            var bomVersion = values.bom_version;
            var orderQty = values.order_qty || 1;
            
//            if (!productCode) {
//                Ext.Msg.alert('提示', '请选择产品');
//                return;
//            }
            
            Ext.Ajax.request({
                url: 'product/getCPBomListAction.action',
                method: 'POST',
                params: {
                    start: 0,
                    limit: 9999
                },
                success: function(response) {
                    var data = Ext.decode(response.responseText);
                    var result = data.result || [];
                    var bomList = [];
                    
                    Ext.each(result, function(item) {
                        var code = item[1];
                        var version = item[8];
                        if (code === productCode && version === bomVersion) {
                            bomList.push({
                                part_id: item[3],
                                part_code: item[4],
                                part_name: item[5],
                                part_spec: item[6],
                                unit: '',
                                qty: (item[7] || 1) * orderQty
                            });
                        }
                    });
                    
                    if (bomList.length === 0) {
                        Ext.Msg.alert('提示', '该产品暂无BOM');
                        return;
                    }
                    
                    bomWin.close();
                    
                    var detailGrid = win.down('#detailGrid');
                    var detailStore = detailGrid.getStore();
                    
                    Ext.each(bomList, function(item) {
                        detailStore.add({
                            part_id: item.part_id,
                            part_name: item.part_name,
                            part_spec: item.part_spec,
                            part_model: '',
                            unit: item.unit,
                            qty: item.qty,
                            unit_price: 0,
                            total_price: 0,
                            supplier_name: '',
                            supplier_contact: '',
                            purchase_link: '',
                            remark: '从BOM加载'
                        });
                    });
                    
                    Ext.Msg.alert('提示', 'BOM加载成功，共 ' + bomList.length + ' 个零件');
                },
                failure: function() {
                    Ext.Msg.alert('提示', '加载BOM失败');
                }
            });
        }, this);
    },
    
    // ========== 零件搜索 ==========
    searchPart: function(btn) {
        var win = btn.up('cppurchaseapplydetailedit');
        var searchField = win.down('[name=searchKey]');
        var searchKey = searchField ? searchField.getValue() : '';
        var grid = win.down('#partGrid');
        var store = grid.getStore();
        
        if (!searchKey || searchKey.trim() === '') {
            store.clearFilter();
        } else {
            store.filterBy(function(record) {
                var name = record.get('part_name') || '';
                var code = record.get('part_code') || '';
                return name.indexOf(searchKey) > -1 || code.indexOf(searchKey) > -1;
            });
        }
    },
    
    // ========== 重置搜索 ==========
    resetSearch: function(btn) {
        var win = btn.up('cppurchaseapplydetailedit');
        var searchField = win.down('[name=searchKey]');
        if (searchField) {
            searchField.setValue('');
        }
        var grid = win.down('#partGrid');
        grid.getStore().clearFilter();
    }
});