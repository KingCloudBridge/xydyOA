Ext.define('XYDYOA.controller.xydy_1108', {
    extend: 'Ext.app.Controller',
    views: [
        'product.CPDeviceOrderList',
        'product.CPDeviceOrderEdit',
        'product.CPBomLoadWindow'
    ],
    stores: [
        'CPDeviceOrder'
    ],
    models: [
        'CPDeviceOrder'
    ],
    refs: [
        { ref: 'deviceOrderList', selector: 'cpdeviceorderlist' }
    ],
    init: function (currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('cpdeviceorderlist'));

        var grid = me.getDeviceOrderList();
        grid.down('button[action=refreshDeviceOrder]').on('click', me.refreshDeviceOrder, me);
        grid.down('button[action=addDeviceOrder]').on('click', me.addDeviceOrder, me);
        // ========== 新增：注册BOM弹窗事件 ==========
        this.control({
            'cpbomloadwindow button[action=confirmBomLoad]': {
                click: me.confirmBomLoad
            },
            // 新增：清空明细
            'cpdeviceorderedit button[action=clearDetail]': {
                click: me.clearDetail
            },
            // 新增：删除选中行
            'cpdeviceorderedit button[action=delDetailRow]': {
                click: me.delDetailRow
            }
        });
        me.refreshDeviceOrder();
    },

    // ========== 刷新 ==========
    refreshDeviceOrder: function () {
        var me = this;
        var store = Ext.getStore('CPDeviceOrder');
        if (!store) {
            console.error('Store not found');
            return;
        }
        store.load({
            callback: function(records, operation, success) {
                console.log('加载成功:', success);
                console.log('返回记录数:', records ? records.length : 0);
                var grid = me.getDeviceOrderList();
                if (grid) {
                    grid.getView().refresh();
                }
            }
        });
    },

    // ========== 新增订单（显示编辑窗口） ==========
    addDeviceOrder: function () {
        var win = Ext.create('XYDYOA.view.product.CPDeviceOrderEdit');
        win.operType = 'add';
        win.show();

        // BOM加载按钮点击打开弹窗
        var bomBtn = win.down('button[action=loadBom]');
        if (bomBtn) {
            bomBtn.on('click', function() {
                var bomWin = Ext.create('XYDYOA.view.product.CPBomLoadWindow');
                bomWin.show();
            }, this);
        }
    },
    // ========== BOM加载确认 ==========
    confirmBomLoad: function (btn) {
        var win = btn.up('window');
        var form = win.down('#bomForm').getForm();
        var productCode = form.findField('product_code').getValue();
        var bomVersion = form.findField('bom_version').getValue();
        
        // 如果 product_code 是空的，从下拉框取
        if (!productCode) {
            var combo = win.down('combobox');
            var record = combo.findRecordByValue(combo.getValue());
            if (record) {
                productCode = record.get('code');
                bomVersion = record.get('bom_version');
            }
        }
        
        // 加载BOM数据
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
                
                // 过滤出对应产品和BOM版本的BOM数据
                Ext.each(result, function(item) {
                    // 数组格式: [bom_id, product_code, product_name, part_id, part_code, part_name, part_spec, need_qty, bom_version, create_time, remark]
                    var code = item[1];
                    var version = item[8];
                    if (code === productCode && version === bomVersion) {
                        bomList.push({
                            part_id: item[3],
                            part_code: item[4],
                            part_name: item[5],
                            part_spec: item[6],
                            need_qty: item[7],
                            unit: ''
                        });
                    }
                });
                
                if (bomList.length === 0) {
                    Ext.Msg.alert('提示', '该产品暂无BOM');
                    return;
                }
                
                // 关闭BOM加载窗口
                win.close();
                
                // 获取主编辑窗口
                var mainWin = Ext.WindowManager.getActive();
                if (mainWin && mainWin.xtype === 'cpdeviceorderedit') {
                    var detailGrid = mainWin.down('#detailGrid');
                    var detailStore = detailGrid.getStore();
                    
                    // 清空已有明细
                    detailStore.removeAll();
                    
                    // 添加BOM零件到明细
                    Ext.each(bomList, function(item) {
                        detailStore.add({
                            part_code: item.part_code,
                            part_name: item.part_name,
                            part_spec: item.part_spec,
                            unit: item.unit,
                            out_qty: item.need_qty || 1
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
    // ========== 清空明细 ==========
    clearDetail: function (btn) {
        var win = btn.up('cpdeviceorderedit');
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
    // ========== 删除选中明细行 ==========
    delDetailRow: function (btn) {
        var grid = btn.up('#detailGrid');
        var sel = grid.getSelectionModel().getSelection();
        
        if (sel.length === 0) {
            Ext.Msg.alert('提示', '请选中要删除的行');
            return;
        }
        
        Ext.Msg.confirm('确认删除', '确定删除选中的 ' + sel.length + ' 行明细？', function (opt) {
            if (opt === 'yes') {
                grid.getStore().remove(sel);
            }
        });
    }
});