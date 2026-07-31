Ext.define('XYDYOA.controller.xydy_1105', {
    extend: 'Ext.app.Controller',
    views: [
        'product.CPStockVoucherInList',
        'product.CPStockVoucherDetailInList',
        'product.CPStockVoucherInEdit',
        'product.CPStockVoucherDetailInAdd'
    ],
    stores: [
        'CPStockVoucherIn',
        'CPStockVoucherDetailIn',
        'CPPart',
        'CPSupplier',
        'CPWarehouse',
        'DictEmployee'  
    ],
    models: [
        'CPStockVoucherIn',
        'CPStockVoucherDetailIn',
        'CPPart',
        'CPSupplier'
    ],
    refs: [
        { ref: 'stockVoucherInList', selector: 'cpstockvoucherinlist' },
        { ref: 'stockVoucherDetailInList', selector: 'cpstockvoucherdetailinlist' }
    ],
    init: function (currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('cpstockvoucherinlist'));
        currModulePage.add(Ext.widget('cpstockvoucherdetailinlist'));

        var voucherList = me.getStockVoucherInList();
        voucherList.down('button[action=refreshStockVoucherIn]').on('click', me.refreshStockVoucherIn, me);
        voucherList.down('button[action=queryStockVoucherIn]').on('click', me.queryStockVoucherIn, me);
        voucherList.down('button[action=resetStockVoucherIn]').on('click', me.resetStockVoucherIn, me);
        voucherList.down('button[action=addStockVoucherIn]').on('click', me.addStockVoucherIn, me);
        voucherList.down('button[action=updateStockVoucherIn]').on('click', me.updateStockVoucherIn, me);
        voucherList.down('button[action=delStockVoucherIn]').on('click', me.delStockVoucherIn, me);
        voucherList.down('button[action=confirmStockVoucherIn]').on('click', me.confirmStockVoucherIn, me);
        voucherList.on('itemclick', me.onVoucherSelect, me);

        this.control({
            'cpstockvoucherinedit button[action=saveStockVoucherIn]': {
                click: me.saveStockVoucherIn
            },
            'cpstockvoucherinedit button[action=addDetailRowIn]': {
                click: me.addDetailRowIn
            },
            'cpstockvoucherinedit button[action=delDetailRowIn]': {
                click: me.delDetailRowIn
            },
            'cpstockvoucherinedit button[action=clearDetailIn]': {
                click: me.clearDetailIn
            },
            'cpstockvoucherinedit button[action=loadBomIn]': {
                click: me.loadBomIn
            },
            'cpstockvoucherdetailinadd button[action=saveDetailItemIn]': {
                click: me.saveDetailItemIn
            },
            'cpbomloadwindow button[action=confirmBomLoad]': {
                click: me.confirmBomLoad
            }
        });

        me.refreshStockVoucherIn();
    },

    // ========== 日期格式化工具方法 ==========
    /**
     * 格式化日期用于请求参数
     * @param {Date} date 日期对象
     * @param {Boolean} isEndDate 是否为结束日期（true=23:59:59, false=00:00:00）
     * @returns {String} 格式化后的日期字符串
     */
    formatDateForRequest: function(date, isEndDate) {
        if (!date) return null;
        var cloneDate = Ext.Date.clone(date);
        if (isEndDate) {
            cloneDate.setHours(23, 59, 59, 999);
        } else {
            cloneDate.setHours(0, 0, 0, 0);
        }
        return Ext.Date.format(cloneDate, 'Y-m-d H:i:s');
    },

    // ========== 查询入库单 ==========
    queryStockVoucherIn: function () {
        var me = this;
        var grid = me.getStockVoucherInList();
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
                    // ✅ 使用工具方法处理日期
                    if (name === 'voucher_bdate') {
                        filterParams[name] = me.formatDateForRequest(val, false);
                    } else if (name === 'voucher_edate') {
                        filterParams[name] = me.formatDateForRequest(val, true);
                    } else {
                        filterParams[name] = Ext.Date.format(val, 'Y-m-d H:i:s');
                    }
                } else {
                    filterParams[name] = val;
                }
            }
        });
        
        var store = Ext.getStore('CPStockVoucherIn');
        if (!store) {
            console.error('Store CPStockVoucherIn 未找到');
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

    // ========== 重置入库单 ==========
    resetStockVoucherIn: function () {
        var me = this;
        var grid = me.getStockVoucherInList();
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
        var confirmFlag = buttongroup.down('[name=confirm_flag]');
        var projectName = buttongroup.down('[name=project_name]');
        var bdate = buttongroup.down('[name=voucher_bdate]');
        var edate = buttongroup.down('[name=voucher_edate]');
        
        if (acctType) acctType.setValue('');
        if (confirmFlag) confirmFlag.setValue('');
        if (projectName) projectName.setValue('');
        
        // ✅ 重置日期：设为空，不设默认值
        if (bdate) bdate.setValue(null);
        if (edate) edate.setValue(null);
        
        me.refreshStockVoucherIn();
    },

    // ========== 刷新入库单 ==========
    refreshStockVoucherIn: function () {
        var me = this;
        var store = Ext.getStore('CPStockVoucherIn');
        if (!store) {
            console.error('Store not found');
            return;
        }
        // ✅ 不传任何参数，只加载数据
        store.load({
            params: {
                jsonString: Ext.encode({})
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
                var grid = me.getStockVoucherInList();
                if (grid) {
                    grid.getView().refresh();
                }
            }
        });
    },

    // ========== 新增入库单 ==========
    addStockVoucherIn: function () {
        var win = Ext.create('XYDYOA.view.product.CPStockVoucherInEdit');
        win.operType = 'add';
        
        var mainForm = win.down('#mainForm');
        if (mainForm) {
            var form = mainForm.getForm();
            form.reset();
            mainForm.down('[name=voucher_date]').setValue(new Date());
            mainForm.down('[name=receive_time]').setValue(new Date());
            mainForm.down('[name=opt_emp]').setValue(Ext.util.Cookies.get('empName') || '');
            mainForm.down('[name=acct_type]').setValue('10');
            mainForm.down('[name=confirm_flag]').setValue('0');
        }
        
        var detailGrid = win.down('#detailGrid');
        if (detailGrid) {
            detailGrid.getStore().removeAll();
        }
        
        win.show();
    },

 // ========== 修改入库单 ==========
    updateStockVoucherIn: function () {
        var me = this;
        var grid = me.getStockVoucherInList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条入库单记录');
            return;
        }
        var record = selRecords[0];
        var win = Ext.create('XYDYOA.view.product.CPStockVoucherInEdit');
        win.operType = 'edit';
        win.setTitle('修改入库单');
        var formPanel = win.down('#mainForm');
        var form = formPanel.getForm();
        
        // ✅ 先 loadRecord
        form.loadRecord(record);
        
        // 手动修正日期字段
        var voucherDateField = formPanel.down('[name=voucher_date]');
        var receiveTimeField = formPanel.down('[name=receive_time]');
        
        if (voucherDateField && record.get('voucher_date')) {
            var dateVal = record.get('voucher_date');
            if (Ext.isString(dateVal)) {
                var parsed = Ext.Date.parse(dateVal, 'Y-m-d H:i:s') || 
                            Ext.Date.parse(dateVal, 'Y-m-d') || 
                            new Date(dateVal);
                if (parsed && !isNaN(parsed.getTime())) {
                    voucherDateField.setValue(parsed);
                }
            }
        }
        
        if (receiveTimeField && record.get('receive_time')) {
            var timeVal = record.get('receive_time');
            if (Ext.isString(timeVal)) {
                var parsed = Ext.Date.parse(timeVal, 'Y-m-d H:i:s') || 
                            Ext.Date.parse(timeVal, 'Y-m-d') || 
                            new Date(timeVal);
                if (parsed && !isNaN(parsed.getTime())) {
                    receiveTimeField.setValue(parsed);
                }
            }
        }

        // ========== ✅ 操作人编码转姓名 ==========
        var optEmpCode = record.get('opt_emp');
        if (optEmpCode && optEmpCode !== '') {
            var empStore = Ext.getStore('DictEmployee');
            if (empStore) {
                // 如果员工数据已加载
                if (empStore.getCount() > 0) {
                    var empRecord = empStore.findRecord('code', optEmpCode);
                    if (empRecord) {
                        formPanel.down('[name=opt_emp]').setValue(empRecord.get('name'));
                    } else {
                        // 找不到对应员工，显示编码
                        formPanel.down('[name=opt_emp]').setValue(optEmpCode);
                    }
                } else {
                    // 如果员工数据未加载，先加载再处理
                    empStore.load({
                        callback: function() {
                            var empRecord = empStore.findRecord('code', optEmpCode);
                            if (empRecord) {
                                formPanel.down('[name=opt_emp]').setValue(empRecord.get('name'));
                            } else {
                                formPanel.down('[name=opt_emp]').setValue(optEmpCode);
                            }
                        }
                    });
                }
            }
        }

        // ========== 加载明细 ==========
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        detailStore.removeAll();
        
        var voucherId = record.get('voucher_id');
        if (voucherId) {
            detailStore.load({
                params: {
                    jsonString: Ext.encode({
                        voucher_id: voucherId
                    })
                },
                callback: function(records, op, success) {
                    console.log('明细加载结果:', success, records ? records.length : 0);
                    if (records && records.length > 0) {
                        console.log('第一条明细:', records[0].getData());
                    }
                    detailGrid.getView().refresh();
                }
            });
        }
        
        win.show();
    },

    // ========== 删除入库单 ==========
    delStockVoucherIn: function () {
        var me = this;
        var grid = me.getStockVoucherInList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length === 0) {
            Ext.Msg.alert('提示', '请选择要删除的数据');
            return;
        }
        if (selRecords.length > 1) {
            Ext.Msg.alert('提示', '请只选择一条记录');
            return;
        }
        
        Ext.Msg.confirm('确认删除', '确定删除选中的入库单？明细同步删除', function (opt) {
            if (opt !== 'yes') return;
            
            var record = selRecords[0];
            var voucherId = record.get('voucher_id');
            
            var requestConfig = {
                url: 'product/delCPStockVoucherInAction.action',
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
                                me.refreshStockVoucherIn();
                                Ext.Msg.alert('提示', '删除成功');
                            } else {
                                Ext.Msg.alert('失败', jsonData.msg || '删除异常');
                            }
                        } catch (e) {
                            me.refreshStockVoucherIn();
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

    // ========== 审核入库单 ==========
    confirmStockVoucherIn: function () {
        var me = this;
        var grid = me.getStockVoucherInList();
        var selRecords = grid.getSelectionModel().getSelection();
        if (selRecords.length !== 1) {
            Ext.Msg.alert('提示', '请选择一条入库单记录');
            return;
        }
        var record = selRecords[0];
        var confirmFlag = record.get('confirm_flag');
        if (confirmFlag === '1') {
            Ext.Msg.alert('提示', '该入库单已审核');
            return;
        }

        Ext.Msg.confirm('确认审核', '确定审核选中的入库单？', function (opt) {
            if (opt !== 'yes') return;
            
            var voucherId = record.get('voucher_id');
            var confirmEmp = Ext.util.Cookies.get('empSn');
            
            Ext.Ajax.request({
                url: 'product/confirmCPStockVoucherInAction.action',
                method: 'POST',
                params: {
                    jsonString: Ext.encode({
                        voucher_id: voucherId,
                        approve_emp_code: confirmEmp
                    })
                },
                success: function (resp) {
                    var res = Ext.decode(resp.responseText);
                    if (res.success) {
                        me.refreshStockVoucherIn();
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

    // ========== 选中行加载明细 ==========
    onVoucherSelect: function (grid, record) {
        var me = this;
        var detailStore = Ext.getStore('CPStockVoucherDetailIn');
        detailStore.removeAll();

        if(record){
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
        }
    },

    // ========== 保存入库单 ==========
    saveStockVoucherIn: function (btn) {
        var me = this;
        var win = btn.up('cpstockvoucherinedit');
        var mainFormPanel = win.down('#mainForm');
        var form = mainFormPanel.getForm();
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请完善主表单必填项');
            return;
        }
        if (detailStore.getCount() <= 0) {
            Ext.Msg.alert('提示', '至少添加一条入库明细');
            return;
        }

        var mainData = form.getValues();
        console.log('mainData:', mainData);
        console.log('voucher_id:', mainData.voucher_id);

        if (!mainData.voucher_id) {
            var voucherIdField = mainFormPanel.query('[name=voucher_id]')[0];
            if (voucherIdField) {
                mainData.voucher_id = voucherIdField.getValue();
            }
        }

        var detailList = [];
        detailStore.each(function (rec) {
            detailList.push(rec.getData());
        });

        Ext.Ajax.request({
            url: 'product/saveCPStockVoucherInAction.action',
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
                        me.refreshStockVoucherIn();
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

    // ========== 添加明细行 ==========
    addDetailRowIn: function (btn) {
        var grid = btn.up('#detailGrid');
        var parentWin = btn.up('cpstockvoucherinedit');
        var itemWin = Ext.create('XYDYOA.view.product.CPStockVoucherDetailInAdd');
        itemWin.operType = 'add';
        itemWin.targetGrid = grid;
        itemWin.parentMainWin = parentWin;
        itemWin.show();
    },

    // ========== 删除明细行 ==========
    delDetailRowIn: function (btn) {
        var grid = btn.up('#detailGrid');
        var sel = grid.getSelectionModel().getSelection();
        if (sel.length === 0) {
            Ext.Msg.alert('提示', '请选中明细行');
            return;
        }
        grid.getStore().remove(sel);
    },

    // ========== 清空明细 ==========
    clearDetailIn: function (btn) {
        var win = btn.up('cpstockvoucherinedit');
        var detailGrid = win.down('#detailGrid');
        var detailStore = detailGrid.getStore();
        
        if (detailStore.getCount() === 0) {
            Ext.Msg.alert('提示', '明细已为空');
            return;
        }
        
        Ext.Msg.confirm('确认清空', '确定清空所有明细？', function (opt) {
            if (opt === 'yes') {
                detailStore.removeAll();
            }
        });
    },

    // ========== 从BOM加载 ==========
    loadBomIn: function (btn) {
        var bomWin = Ext.create('XYDYOA.view.product.CPBomLoadWindow');
        bomWin.show();
    },

    // ========== BOM加载确认 ==========
    confirmBomLoad: function (btn) {
        var win = btn.up('window');
        var form = win.down('#bomForm').getForm();
        var values = form.getValues();
        
        var productCode = values.product_code;
        var bomVersion = values.bom_version;
        var orderQty = values.order_qty || 1;
        
//        if (!productCode) {
//            Ext.Msg.alert('提示', '请选择产品');
//            return;
//        }
        
        Ext.Ajax.request({
            url: 'product/getCPBomListAction.action',
            method: 'POST',
            params: {
                start: 0,
                limit: 9999
            },
            success: function (response) {
                var data = Ext.decode(response.responseText);
                var result = data.result || [];
                var bomList = [];
                
                Ext.each(result, function (item) {
                    var code = item[1];
                    var version = item[8];
                    if (code === productCode && version === bomVersion) {
                        bomList.push({
                            part_id: item[3],
                            part_code: item[4],
                            part_name: item[5],
                            part_spec: item[6],
                            unit: '',
                            acct_qty: (item[7] || 1) * orderQty
                        });
                    }
                });
                
                if (bomList.length === 0) {
                    Ext.Msg.alert('提示', '该产品暂无BOM');
                    return;
                }
                
                win.close();
                
                var mainWin = Ext.WindowManager.getActive();
                if (mainWin && mainWin.xtype === 'cpstockvoucherinedit') {
                    var detailGrid = mainWin.down('#detailGrid');
                    var detailStore = detailGrid.getStore();
                    
                    Ext.each(bomList, function (item) {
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
            failure: function () {
                Ext.Msg.alert('提示', '加载BOM失败');
            }
        });
    },

    // ========== 保存明细项 ==========
    saveDetailItemIn: function (btn) {
        var win = btn.up('cpstockvoucherdetailinadd');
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

        var newRec = Ext.create('XYDYOA.model.CPStockVoucherDetailIn', vals);
        store.add(newRec);
        win.close();
        Ext.Msg.alert('提示', '添加成功');
    }
});