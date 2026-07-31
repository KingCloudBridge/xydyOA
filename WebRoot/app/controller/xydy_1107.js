Ext.define('XYDYOA.controller.xydy_1107', {
    extend: 'Ext.app.Controller',
    views: [
        'product.CPStockVoucherOutList',
        'product.CPStockVoucherDetailOutList'
    ],
    stores: [
        'CPStockVoucherOut',
        'CPStockVoucherDetailOut',
        'CPPart',
        'CPSupplier'
    ],
    models: [
        'CPStockVoucherOut',
        'CPStockVoucherDetailOut',
        'CPPart',
        'CPSupplier'
    ],
    refs: [
        { ref: 'stockVoucherOutList', selector: 'cpstockvoucheroutlist' },
        { ref: 'stockVoucherDetailOutList', selector: 'cpstockvoucherdetailoutlist' }
    ],
    init: function (currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('cpstockvoucheroutlist'));
        currModulePage.add(Ext.widget('cpstockvoucherdetailoutlist'));

        var voucherList = me.getStockVoucherOutList();
        voucherList.down('button[action=refreshStockVoucherOut]').on('click', me.refreshStockVoucherOut, me);
        voucherList.down('button[action=queryStockVoucherOut]').on('click', me.queryStockVoucherOut, me);
        voucherList.down('button[action=resetStockVoucherOut]').on('click', me.resetStockVoucherOut, me);
        voucherList.down('button[action=addStockVoucherOut]').on('click', me.addStockVoucherOut, me);
        voucherList.down('button[action=updateStockVoucherOut]').on('click', me.updateStockVoucherOut, me);
        voucherList.down('button[action=delStockVoucherOut]').on('click', me.delStockVoucherOut, me);
        voucherList.down('button[action=confirmStockVoucherOut]').on('click', me.confirmStockVoucherOut, me);
        voucherList.on('itemclick', me.onVoucherSelect, me);

        this.control({
            'cpstockvoucheroutedit button[action=saveStockVoucherOut]': {
                click: me.saveStockVoucherOut
            },
            'cpstockvoucheroutedit button[action=addDetailRowOut]': {
                click: me.addDetailRowOut
            },
            'cpstockvoucheroutedit button[action=delDetailRowOut]': {
                click: me.delDetailRowOut
            },
            'cpstockvoucheroutedit button[action=clearDetailOut]': {
                click: me.clearDetailOut
            },
            'cpstockvoucheroutedit button[action=loadBomOut]': {
                click: me.loadBomOut
            },
            'cpstockvoucherdetailoutadd button[action=saveDetailItemOut]': {
                click: me.saveDetailItemOut
            },
            'cpbomloadwindow button[action=confirmBomLoad]': {
                click: me.confirmBomLoad
            }
        });

        me.refreshStockVoucherOut();
    },

    // ✅ 修改查询出库单 - 日期处理去掉时分秒
    queryStockVoucherOut: function () {
        var me = this;
        var grid = me.getStockVoucherOutList();
        if (!grid) {
            console.error('Grid未找到');
            return;
        }
        
        var buttongroup = grid.down('buttongroup');
        if (!buttongroup) {
            console.error('未找到buttongroup');
            return;
        }
        
        var components = buttongroup.query('[name]');
        var filterParams = {};
        
        Ext.each(components, function (comp) {
            var name = comp.getName();
            var val = comp.getValue();
            if (val !== '' && val !== null && val !== undefined) {
                if (val instanceof Date) {
                    // ✅ 日期处理：开始日期和截止日期分别处理
                    if (name === 'voucher_bdate') {
                        // 开始日期：设置为 00:00:00
                        var startDate = Ext.Date.clone(val);
                        startDate.setHours(0, 0, 0, 0);
                        filterParams[name] = Ext.Date.format(startDate, 'Y-m-d H:i:s');
                    } else if (name === 'voucher_edate') {
                        // 截止日期：设置为 23:59:59
                        var endDate = Ext.Date.clone(val);
                        endDate.setHours(23, 59, 59, 999);
                        filterParams[name] = Ext.Date.format(endDate, 'Y-m-d H:i:s');
                    } else {
                        filterParams[name] = Ext.Date.format(val, 'Y-m-d');
                    }
                } else {
                    filterParams[name] = val;
                }
            }
        });
        
        // ========== 固定 acct_type 为 2%（出库） ==========
        filterParams.acct_type = '2%';
        
        var store = Ext.getStore('CPStockVoucherOut');
        if (!store) {
            console.error('Store CPStockVoucherOut 未找到');
            return;
        }
        
        store.currentPage = 1;
        store.load({
            params: {
                jsonString: Ext.encode(filterParams)
            },
            callback: function (records, operation, success) {
                if (success) {
                    console.log('查询成功，共 ' + (records ? records.length : 0) + ' 条记录');
                } else {
                    console.error('查询失败');
                }
            }
        });
    },

    // ✅ 修改重置方法 - 日期重置不带时分秒
    resetStockVoucherOut: function () {
        var me = this;
        var grid = me.getStockVoucherOutList();
        if (!grid) {
            console.error('Grid未找到');
            return;
        }
        
        var buttongroup = grid.down('buttongroup');
        if (!buttongroup) {
            console.error('未找到buttongroup');
            return;
        }
        
        // 重置各个字段
        var acctType = buttongroup.down('[name=acct_type]');
        var projectName = buttongroup.down('[name=project_name]');
        var bdate = buttongroup.down('[name=voucher_bdate]');
        var edate = buttongroup.down('[name=voucher_edate]');
        var confirmFlag = buttongroup.down('[name=confirm_flag]');
        
        if (acctType) acctType.setValue('');
        if (projectName) projectName.setValue('');
        if (confirmFlag) confirmFlag.setValue('');
        
        // ✅ 重置日期（去掉时分秒）
        if (bdate) {
            var startDate = new Date();
            startDate.setDate(startDate.getDate() - 7);
            startDate.setHours(0, 0, 0, 0);
            bdate.setValue(startDate);
        }
        if (edate) {
            var endDate = new Date();
            endDate.setHours(0, 0, 0, 0);
            edate.setValue(endDate);
        }
        
        me.refreshStockVoucherOut();
    },

    refreshStockVoucherOut: function () {
        var me = this;
        var store = Ext.getStore('CPStockVoucherOut');
        if (!store) {
            console.error('Store not found');
            return;
        }
        // ========== 固定 acct_type 为 2%（出库） ==========
        store.load({
            params: {
                jsonString: Ext.encode({
                    acct_type: '2%'
                })
            },
            callback: function(records, operation, success) {
                console.log('加载成功:', success);
                console.log('返回记录数:', records ? records.length : 0);
                if (records && records.length > 0) {
                    var first = records[0];
                    console.log('第一条原始数据:', first.data);
                    console.log('voucher_id:', first.get('voucher_id'));
                    console.log('voucher_no:', first.get('voucher_no'));
                    console.log('所有字段:', first.getData());
                }
                var grid = me.getStockVoucherOutList();
                if (grid) {
                    grid.getView().refresh();
                }
            }
        });
    },

    addStockVoucherOut: function () {
        var win = Ext.create('XYDYOA.view.product.CPStockVoucherOutEdit');
        win.operType = 'add';
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        detailStore.removeAll();
        win.show();
    },

    updateStockVoucherOut: function () {
        var me = this;
        var grid = me.getStockVoucherOutList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条出库单记录');
            return;
        }
        var record = selRecords[0];

        var win = Ext.create('XYDYOA.view.product.CPStockVoucherOutEdit');
        win.operType = 'edit';
        win.setTitle('修改出库单');

        var formPanel = win.down('#mainForm');
        var form = formPanel.getForm();
        form.loadRecord(record);

        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        detailStore.removeAll();
        
        var voucherId = record.get('voucher_id');
        console.log('voucher_id:', voucherId);
        
        if (voucherId) {
            Ext.Ajax.request({
                url: 'product/getCPStockVoucherDetailOutListAction.action',
                method: 'POST',
                params: {
                    start: 0,
                    limit: 9999,
                    jsonString: Ext.encode({
                        voucher_id: voucherId
                    })
                },
                success: function(response) {
                    var data = Ext.decode(response.responseText);
                    console.log('请求返回数据:', data);
                    if (data.result && data.result.length > 0) {
                        detailStore.loadData(data.result);
                        detailGrid.getView().refresh();
                        console.log('加载了 ' + data.result.length + ' 条明细');
                    } else {
                        console.log('没有明细数据');
                    }
                },
                failure: function(response) {
                    console.error('请求失败:', response);
                }
            });
        }
        
        win.show();
    },

    delStockVoucherOut: function () {
        var me = this;
        var grid = me.getStockVoucherOutList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length === 0) {
            Ext.Msg.alert('提示', '请选择要删除的数据');
            return;
        }
        if (selRecords.length > 1) {
            Ext.Msg.alert('提示', '请只选择一条记录');
            return;
        }
        
        Ext.Msg.confirm('确认删除', '确定删除选中的出库单？明细同步删除', function (opt) {
            if (opt !== 'yes') return;
            
            var record = selRecords[0];
            var voucherId = record.get('voucher_id');
            
            var requestConfig = {
                url: 'product/delCPStockVoucherOutAction.action',
                method: 'POST',
                params: {
                    jsonString: Ext.encode({
                        voucher_id: voucherId
                    })
                },
                callback: function(options, success, response) {
                    if (success == true) {
                        try {
                            var res = Ext.decode(response.responseText);
                            var jsonData = res.jsonString ? Ext.decode(res.jsonString) : res;
                            if (jsonData.success) {
                                me.refreshStockVoucherOut();
                                Ext.Msg.alert('提示', '删除成功');
                            } else {
                                Ext.Msg.alert('失败', jsonData.msg || '删除异常');
                            }
                        } catch (e) {
                            me.refreshStockVoucherOut();
                            Ext.Msg.alert('提示', '删除成功');
                        }
                    } else {
                        Ext.Msg.alert('提示', '网络请求失败');
                    }
                }
            };
            Ext.Ajax.request(requestConfig);
        });
    },

    confirmStockVoucherOut: function () {
        var me = this;
        var grid = me.getStockVoucherOutList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条出库单记录');
            return;
        }
        var record = selRecords[0];
        var confirmFlag = record.get('confirm_flag');
        if (confirmFlag === '1') {
            Ext.Msg.alert('提示', '该出库单已审核');
            return;
        }

        Ext.Msg.confirm('确认审核', '确定审核选中的出库单？', function (opt) {
            if (opt !== 'yes') return;
            
            var voucherId = record.get('voucher_id');
            var confirmEmp = Ext.util.Cookies.get('empSn');
            
            Ext.Ajax.request({
                url: 'product/confirmCPStockVoucherOutAction.action',
                method: 'POST',
                params: {
                    jsonString: Ext.encode({
                        voucher_id: voucherId,
                        confirm_emp: confirmEmp
                    })
                },
                success: function (resp) {
                    var res = Ext.decode(resp.responseText);
                    if (res.success) {
                        me.refreshStockVoucherOut();
                        Ext.Msg.alert('提示', '审核成功');
                    } else {
                        Ext.Msg.alert('失败', res.msg || '审核异常');
                    }
                },
                failure: function () {
                    Ext.Msg.alert('提示', '网络请求失败');
                }
            });
        });
    },

    onVoucherSelect: function (grid, record) {
        var me = this;
        console.log('===点击行触发===');
        console.log('选中record', record);

        var detailStore = Ext.getStore('CPStockVoucherDetailOut');
        detailStore.removeAll();

        if(record){
            console.log('成功拿到单据主键：', record.get('voucher_id'));
            var voucherId = record.get('voucher_id');
            if(!voucherId) return;
            detailStore.load({
                params: {
                    jsonString: Ext.encode({
                        voucher_id: voucherId
                    })
                },
                callback: function(records, op, success){
                    console.log('明细加载回调', success, records);
                }
            });
        }else{
            console.log('没有选中记录');
        }
    },

    saveStockVoucherOut: function (btn) {
        var me = this;
        var win = btn.up('cpstockvoucheroutedit');
        var mainForm = win.down('#mainForm').getForm();
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();

        if (!mainForm.isValid()) {
            Ext.Msg.alert('提示', '请完善主表单必填项');
            return;
        }
        if (detailStore.getCount() <= 0) {
            Ext.Msg.alert('提示', '至少添加一条出库明细');
            return;
        }

        var mainData = mainForm.getValues();
        var detailList = [];
        detailStore.each(function (rec) {
            detailList.push(rec.getData());
        });

        Ext.Ajax.request({
            url: 'product/saveCPStockVoucherOutAction.action',
            method: 'POST',
            params: {
                operType: win.operType,
                mainJson: Ext.encode(mainData),
                detailJson: Ext.encode(detailList)
            },
            success: function (resp) {
                var res = Ext.decode(resp.responseText);
                if (res.success) {
                    win.close();
                    Ext.Msg.alert('提示', win.operType === 'add' ? '新增成功' : '修改成功', function () {
                        me.refreshStockVoucherOut();
                    });
                } else {
                    Ext.Msg.alert('保存失败', res.msg || '服务异常');
                }
            },
            failure: function () {
                Ext.Msg.alert('提示', '网络请求异常');
            }
        });
    },

    addDetailRowOut: function (btn) {
        var grid = btn.up('#detailGrid');
        var parentWin = btn.up('cpstockvoucheroutedit');
        var itemWin = Ext.create('XYDYOA.view.product.CPStockVoucherDetailOutAdd');
        itemWin.operType = 'add';
        itemWin.targetGrid = grid;
        itemWin.parentMainWin = parentWin;
        itemWin.show();
    },

    delDetailRowOut: function (btn) {
        var grid = btn.up('#detailGrid');
        var sel = grid.getSelectionModel().getSelection();
        if (sel.length === 0) {
            Ext.Msg.alert('提示', '请选中明细行');
            return;
        }
        grid.getStore().remove(sel);
    },

    saveDetailItemOut: function (btn) {
        var win = btn.up('cpstockvoucherdetailoutadd');
        var formPanel = win.down('#detailForm');
        var form = formPanel.getForm();
        var grid = win.targetGrid;
        var store = grid.getStore();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请完善必填信息');
            return;
        }

        var vals = form.getValues();

        if (!vals.part_id) {
            Ext.Msg.alert('提示', '请选择零件');
            return;
        }

        var newRec = Ext.create('XYDYOA.model.CPStockVoucherDetailOut', vals);
        store.add(newRec);
        win.close();
        Ext.Msg.alert('提示', '添加成功');
    },

    loadBomOut: function(btn) {
        var bomWin = Ext.create('XYDYOA.view.product.CPBomLoadWindow');
        bomWin.show();
    },

    confirmBomLoad: function(btn) {
        var win = btn.up('window');
        var form = win.down('#bomForm').getForm();
        var productCode = form.findField('product_code').getValue();
        var bomVersion = form.findField('bom_version').getValue();
        
        if (!productCode) {
            var combo = win.down('combobox');
            var record = combo.findRecordByValue(combo.getValue());
            if (record) {
                productCode = record.get('code');
                bomVersion = record.get('bom_version');
            }
        }
        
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
                            unit: '个',
                            acct_qty: item[7] || 1
                        });
                    }
                });
                
                if (bomList.length === 0) {
                    Ext.Msg.alert('提示', '该产品暂无BOM');
                    return;
                }
                
                win.close();
                
                var mainWin = Ext.WindowManager.getActive();
                if (mainWin && mainWin.xtype === 'cpstockvoucheroutedit') {
                    var detailGrid = mainWin.down('#detailGrid');
                    var detailStore = detailGrid.getStore();
                    
                    Ext.each(bomList, function(item) {
                        detailStore.add({
                            part_id: item.part_id,
                            part_code: item.part_code,
                            part_name: item.part_name,
                            part_spec: item.part_spec,
                            unit: item.unit,
                            acct_qty: item.acct_qty
                        });
                    });
                    
                    Ext.Msg.alert('提示', 'BOM加载成功，共 ' + bomList.length + ' 个零件');
                }
            },
            failure: function() {
                Ext.Msg.alert('提示', '加载BOM失败');
            }
        });
    },

    clearDetailOut: function(btn) {
        var win = btn.up('cpstockvoucheroutedit');
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        
        if (detailStore.getCount() === 0) {
            Ext.Msg.alert('提示', '明细已为空');
            return;
        }
        
        Ext.Msg.confirm('确认清空', '确定清空所有明细？', function(opt) {
            if (opt === 'yes') {
                detailStore.removeAll();
            }
        });
    }
});