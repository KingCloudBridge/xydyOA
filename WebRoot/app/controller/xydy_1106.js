Ext.define('XYDYOA.controller.xydy_1106', {
    extend: 'Ext.app.Controller',
    views: [
        'product.CPStockAcctDetailList',
        'product.CPStockAcctFlowList'
    ],
    stores: [
        'CPStockAcctDetail',
        'CPStockAcctFlow'
    ],
    models: [
        'CPStockAcctDetail',
        'CPStockAcctFlow'
    ],
    refs: [
        { ref: 'stockAcctList', selector: 'cpstockacctdetaillist' },
        { ref: 'stockAcctFlowList', selector: 'cpstockacctflowlist' }
    ],
    init: function (currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('cpstockacctdetaillist'));

        var grid = me.getStockAcctList();
        grid.down('button[action=refreshStockAcct]').on('click', me.refreshStockAcct, me);
        grid.down('button[action=queryStockAcct]').on('click', me.queryStockAcct, me);
        grid.down('button[action=resetStockAcct]').on('click', me.resetStockAcct, me);

        // 主表双击事件
        grid.on('itemdblclick', me.onStockAcctDblClick, me);

        // 流水按钮监听
        this.control({
            'cpstockacctflowlist button[action=refreshStockAcctFlow]': {
                click: me.refreshStockAcctFlow
            },
            'cpstockacctflowlist button[action=queryStockAcctFlow]': {
                click: me.queryStockAcctFlow
            },
            'cpstockacctflowlist button[action=resetStockAcctFlow]': {
                click: me.resetStockAcctFlow
            }
        });

        me.refreshStockAcct();
    },

    onStockAcctDblClick: function(grid, record) {
        var partId = record.get('part_id');
        var partCode = record.get('part_code');
        var partName = record.get('part_name');
        
        console.log('=== 双击触发 ===');
        console.log('partId:', partId);
        console.log('partCode:', partCode);
        console.log('partName:', partName);
        
        if (!partId) {
            Ext.Msg.alert('提示', '该记录没有零件ID');
            return;
        }
        
        // 创建弹窗
        var win = Ext.create('Ext.window.Window', {
            title: '零件流水明细 - ' + (partCode || '') + ' ' + (partName || ''),
            width: 900,
            height: 500,
            modal: true,
            layout: 'fit',
            items: [{
                xtype: 'cpstockacctflowlist',
                part_id: partId
            }],
            buttons: [{
                text: '关闭',
                handler: function() {
                    win.close();
                }
            }]
        });
        
        win.show();
        
        // 加载流水数据
        var flowGrid = win.down('cpstockacctflowlist');
        var flowStore = flowGrid.getStore();
        
        console.log('flowStore:', flowStore);
        console.log('请求参数:', Ext.encode({part_id: partId}));
        
        flowStore.load({
            params: {
                jsonString: Ext.encode({
                    part_id: partId
                })
            },
            callback: function(records, operation, success) {
                console.log('流水加载回调 - success:', success);
                console.log('流水加载回调 - records:', records);
                console.log('流水加载回调 - operation:', operation);
                if (success) {
                    console.log('流水加载成功，共 ' + (records ? records.length : 0) + ' 条记录');
                } else {
                    console.error('流水加载失败');
                    console.error('错误信息:', operation.error);
                }
            }
        });
    },

    // ========== 主表查询 ==========
    queryStockAcct: function () {
        var me = this;
        var grid = me.getStockAcctList();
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
                    filterParams[name] = Ext.util.Format.date(val, 'Y-m-d H:i:s');
                } else {
                    filterParams[name] = val;
                }
            }
        });

        var store = Ext.getStore('CPStockAcctDetail');
        if (!store) {
            console.error('Store CPStockAcctDetail 未找到');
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

    // 重置
    resetStockAcct: function () {
        var me = this;
        var grid = me.getStockAcctList();
        var buttongroup = grid.down('buttongroup');
        var components = buttongroup.query('[name]');
        Ext.each(components, function (comp) {
            if (comp.setValue) {
                comp.setValue('');
            }
        });
        me.refreshStockAcct();
    },

    // 刷新
    refreshStockAcct: function () {
        var me = this;
        var store = Ext.getStore('CPStockAcctDetail');
        if (!store) {
            console.error('Store not found');
            return;
        }
        store.load({
            callback: function(records, operation, success) {
                console.log('加载成功:', success);
                console.log('返回记录数:', records ? records.length : 0);
                var grid = me.getStockAcctList();
                if (grid) {
                    grid.getView().refresh();
                }
            }
        });
    },

    // ========== 流水表查询 ==========
    queryStockAcctFlow: function (btn) {
        var grid = btn.up('cpstockacctflowlist');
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

        // 保留 part_id（从主表双击传入）
        if (grid.part_id) {
            filterParams.part_id = grid.part_id;
        }

        Ext.each(components, function (comp) {
            var name = comp.getName();
            var val = comp.getValue();
            if (val !== '' && val !== null && val !== undefined) {
                if (val instanceof Date) {
                    filterParams[name] = Ext.util.Format.date(val, 'Y-m-d H:i:s');
                } else {
                    filterParams[name] = val;
                }
            }
        });

        var store = grid.getStore();
        if (!store) {
            console.error('Store CPStockAcctFlow 未找到');
            return;
        }

        store.currentPage = 1;
        store.load({
            params: {
                jsonString: Ext.encode(filterParams)
            },
            callback: function (records, operation, success) {
                if (success) {
                    console.log('流水查询成功，共 ' + (records ? records.length : 0) + ' 条记录');
                } else {
                    console.error('流水查询失败');
                }
            }
        });
    },

    resetStockAcctFlow: function (btn) {
        var grid = btn.up('cpstockacctflowlist');
        if (!grid) {
            console.error('Grid未找到');
            return;
        }
        var buttongroup = grid.down('buttongroup');
        var components = buttongroup.query('[name]');
        Ext.each(components, function (comp) {
            if (comp.setValue) {
                comp.setValue('');
            }
        });
        this.refreshStockAcctFlow(btn);
    },

    refreshStockAcctFlow: function (btn) {
        var grid = btn ? btn.up('cpstockacctflowlist') : null;
        if (!grid) {
            grid = this.getStockAcctFlowList();
        }
        if (!grid) {
            console.error('Grid未找到');
            return;
        }
        var store = grid.getStore();
        if (!store) {
            console.error('Store CPStockAcctFlow 未找到');
            return;
        }
        
        var params = {};
        if (grid.part_id) {
            params.part_id = grid.part_id;
        }
        
        store.load({
            params: {
                jsonString: Ext.encode(params)
            },
            callback: function(records, operation, success) {
                console.log('流水加载成功:', success);
                console.log('流水记录数:', records ? records.length : 0);
                grid.getView().refresh();
            }
        });
    }
});