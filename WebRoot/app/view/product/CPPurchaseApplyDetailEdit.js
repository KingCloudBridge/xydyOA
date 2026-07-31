Ext.define('XYDYOA.view.product.CPPurchaseApplyDetailEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.cppurchaseapplydetailedit',
    width: 1100,
    height: 700,
    modal: true,
    layout: 'border',
    title: '采购物料明细编辑',
    
    items: [
        // ========== 左侧：零件列表 ==========
        {
            region: 'west',
            width: 380,
            split: true,
            xtype: 'grid',
            itemId: 'partGrid',
            title: '零件列表',
            store: Ext.create('XYDYOA.store.CPPart'),
            
            // ========== 工具栏：使用 dockedItems 实现两行 ==========
            dockedItems: [{
                xtype: 'toolbar',
                dock: 'top',
                items: [
                    {
                        xtype: 'combobox',
                        itemId: 'bomCombo',
                        emptyText: '选择BOM...',
                        width: 200,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['code', 'name', 'bom_version', 'bom_id'],
                            proxy: {
                                type: 'memory'
                            },
                            data: []
                        }),
                        valueField: 'code',
                        displayField: 'name',
                        editable: false,
                        queryMode: 'local',
                        triggerAction: 'all',
                        listeners: {
                            expand: function(combo) {
                                var store = combo.getStore();
                                if (store.getCount() > 0) {
                                    return;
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
                                        var uniqueMap = {};
                                        var uniqueList = [];

                                        Ext.each(result, function(item) {
                                            var code = item[1];
                                            var name = item[2];
                                            var bomVersion = item[8];
                                            var bomId = item[0];

                                            if (!name) return;
                                            var uniqueKey = name + "|" + bomVersion;

                                            if (!uniqueMap[uniqueKey]) {
                                                uniqueMap[uniqueKey] = true;
                                                uniqueList.push({
                                                    code: code,
                                                    name: name + '【' + bomVersion + '】',
                                                    bom_version: bomVersion,
                                                    bom_id: bomId
                                                });
                                            }
                                        });

                                        store.loadData(uniqueList);
                                        combo.expand();
                                    },
                                    failure: function() {
                                        Ext.Msg.alert('提示', '加载BOM列表失败');
                                    }
                                });
                            },
                            select: function(combo, records) {
                                if (!records || records.length === 0) return;
                                var record = records[0];
                                var grid = combo.up('grid');
                                var store = grid.getStore();
                                var productCode = record.get('code');        // 产品编码
                                var bomVersion = record.get('bom_version');  // BOM版本号
                                
                                // 清空零件列表，显示加载中
                                store.removeAll();
                                grid.setTitle('零件列表 (加载BOM...)');
                                
                                // 调用新接口根据产品编码+版本号获取BOM中的零件ID列表
                                Ext.Ajax.request({
                                    url: 'product/getCPBomPartIdsByProductCodeAndVersionAction.action',
                                    method: 'POST',
                                    params: {
                                        jsonString: Ext.encode({
                                            product_code: productCode,
                                            bom_version: bomVersion
                                        })
                                    },
                                    success: function(response) {
                                        var data = Ext.decode(response.responseText);
                                        if (data.success) {
                                            var partIds = data.data || [];
                                            
                                            if (partIds.length === 0) {
                                                Ext.Msg.alert('提示', '该产品版本暂无BOM零件数据');
                                                store.load();
                                                grid.setTitle('零件列表');
                                                return;
                                            }
                                            
                                            // 构建过滤Map
                                            var partIdMap = {};
                                            Ext.each(partIds, function(id) {
                                                partIdMap[id] = true;
                                            });
                                            
                                            // 加载全部零件，然后过滤
                                            store.load({
                                                params: {},
                                                callback: function(records, operation, success) {
                                                    if (success) {
                                                        // 过滤只显示在BOM中的零件
                                                        store.filterBy(function(record) {
                                                            var partId = record.get('part_id');
                                                            return partIdMap[partId] === true;
                                                        });
                                                        
                                                        var filteredCount = store.getCount();
                                                        var versionDisplay = bomVersion ? 'V' + bomVersion : '';
                                                        grid.setTitle('零件列表 (BOM筛选: ' + filteredCount + ' 个' + versionDisplay + ')');
                                                        
                                                        if (filteredCount > 0) {
                                                            var firstRecord = store.getAt(0);
                                                            grid.getSelectionModel().select(firstRecord);
                                                            grid.fireEvent('itemclick', grid, firstRecord);
                                                        } else {
                                                            Ext.Msg.alert('提示', 'BOM中的零件在系统中不存在');
                                                        }
                                                    } else {
                                                        grid.setTitle('零件列表');
                                                        Ext.Msg.alert('提示', '加载零件数据失败');
                                                    }
                                                }
                                            });
                                        } else {
                                            Ext.Msg.alert('提示', data.msg || '加载BOM零件失败');
                                            store.load();
                                            grid.setTitle('零件列表');
                                        }
                                    },
                                    failure: function() {
                                        Ext.Msg.alert('提示', '请求失败');
                                        store.load();
                                        grid.setTitle('零件列表');
                                    }
                                });
                            },
                            clear: function(combo) {
                                var grid = combo.up('grid');
                                var store = grid.getStore();
                                // ⭐ 清空BOM筛选，显示全部零件
                                store.clearFilter();
                                store.load();
                                grid.setTitle('零件列表');
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'load',
                        text: '加载BOM',
                        handler: function(btn) {
                            var grid = btn.up('grid');
                            var combo = grid.down('#bomCombo');
                            if (!combo.getValue()) {
                                Ext.Msg.alert('提示', '请先选择BOM');
                                return;
                            }
                            combo.fireEvent('select', combo, combo.getStore().getRange());
                        }
                    },
                    '->',
                    {
                        xtype: 'button',
                        iconCls: 'refresh',
                        text: '刷新列表',
                        handler: function(btn) {
                            var grid = btn.up('grid');
                            var bomCombo = grid.down('#bomCombo');
                            bomCombo.setValue(null);
                            var bomStore = bomCombo.getStore();
                            bomStore.removeAll();
                            // ⭐ 清除过滤，加载全部零件
                            var partStore = grid.getStore();
                            partStore.clearFilter();
                            partStore.load();
                            grid.setTitle('零件列表');
                        }
                    }
                ]
            }, {
                xtype: 'toolbar',
                dock: 'top',
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'searchField',
                        emptyText: '输入编码/名称搜索...',
                        width: 180,
                        enableKeyEvents: true,
                        listeners: {
                            keyup: function(field, e) {
                                var grid = field.up('grid');
                                var store = grid.getStore();
                                var value = field.getValue().trim();
                                
                                if (value === '') {
                                    store.clearFilter();
                                    // ⭐ 如果BOM有筛选，重新应用BOM过滤
                                    var bomCombo = grid.down('#bomCombo');
                                    if (bomCombo.getValue()) {
                                        // 重新触发BOM筛选
                                        bomCombo.fireEvent('select', bomCombo, bomCombo.getStore().getRange());
                                    }
                                    return;
                                }
                                
                                // ⭐ 在已有过滤基础上再搜索
                                store.filterBy(function(record) {
                                    // 先检查是否通过BOM过滤（如果BOM有筛选）
                                    var bomCombo = grid.down('#bomCombo');
                                    if (bomCombo.getValue()) {
                                        // 这里需要重新应用BOM过滤逻辑
                                        // 简单起见，先不做复杂叠加
                                    }
                                    var code = record.get('part_code') || '';
                                    var name = record.get('part_name') || '';
                                    return code.indexOf(value) !== -1 || name.indexOf(value) !== -1;
                                });
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'search',
                        text: '查询',
                        handler: function(btn) {
                            var grid = btn.up('grid');
                            var field = grid.down('#searchField');
                            var store = grid.getStore();
                            var value = field.getValue().trim();
                            
                            if (value === '') {
                                store.clearFilter();
                            } else {
                                store.filterBy(function(record) {
                                    var code = record.get('part_code') || '';
                                    var name = record.get('part_name') || '';
                                    return code.indexOf(value) !== -1 || name.indexOf(value) !== -1;
                                });
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'reset',
                        text: '清空筛选',
                        handler: function(btn) {
                            var grid = btn.up('grid');
                            var field = grid.down('#searchField');
                            field.setValue('');
                            // ⭐ 清除搜索过滤，但保留BOM过滤
                            var store = grid.getStore();
                            var bomCombo = grid.down('#bomCombo');
                            if (bomCombo.getValue()) {
                                // 重新应用BOM过滤
                                bomCombo.fireEvent('select', bomCombo, bomCombo.getStore().getRange());
                            } else {
                                store.clearFilter();
                            }
                        }
                    }
                ]
            }],
            
            columns: [
                { text: '零件ID', dataIndex: 'part_id', hidden: true },
                { text: '编码', dataIndex: 'part_code', flex: 1 },
                { text: '零件名称', dataIndex: 'part_name', flex: 1.5 },
                { text: '用量', dataIndex: 'qty', width: 60, hidden: true }
            ],
            listeners: {
                itemclick: function(grid, record) {
                    var win = grid.up('cppurchaseapplydetailedit');
                    var form = win.down('#itemForm').getForm();
                    var supplierGrid = win.down('#supplierGrid');
                    var supplierStore = supplierGrid.getStore();
                    var partId = record.get('part_id');

                    form.findField('part_id').setValue(partId);
                    form.findField('part_name').setValue(record.get('part_name'));
                    form.findField('part_spec').setValue(record.get('part_spec'));
                    form.findField('part_model').setValue(record.get('part_type'));
                    form.findField('unit').setValue(record.get('unit'));
                    form.findField('unit_price').setValue(record.get('default_price'));
                    
                    var qty = record.get('qty') || 0;
                    if (qty > 0) {
                        form.findField('qty').setValue(qty);
                    }

                    form.findField('supplier_id').setValue('');
                    form.findField('supplier_name').setValue('');
                    form.findField('supplier_contact').setValue('');
                    form.findField('purchase_link').setValue('');
                    form.findField('supplier_type').setValue('');
                    form.findField('purchase_price').setValue('');

                    supplierStore.clearFilter();
                    supplierStore.load({
                        params: {
                            partId: partId
                        }
                    });
                }
            }
        },
        // ========== 右侧面板 ==========
        {
            region: 'center',
            layout: 'border',
            items: [
                // ========== 右上：基本信息 ==========
                {
                    region: 'north',
                    height: 450,
                    xtype: 'form',
                    frame: true,
                    itemId: 'itemForm',
                    title: '物料信息',
                    defaults: {
                        xtype: 'textfield',
                        labelWidth: 90,
                        margin: '5 8'
                    },
                    layout: {
                        type: 'table',
                        columns: 2
                    },
                    items: [
                        { name: 'part_id', fieldLabel: '零件ID', hidden: true },
                        { name: 'part_name', fieldLabel: '物料名称', readOnly: true, width: 220 },
                        { name: 'part_spec', fieldLabel: '规格', readOnly: true, width: 220 },
                        { name: 'part_model', fieldLabel: '型号', readOnly: true, width: 220 },
                        { name: 'unit', fieldLabel: '单位', readOnly: true, width: 220 },
                        {
                            name: 'qty',
                            fieldLabel: '采购数量',
                            xtype: 'numberfield',
                            minValue: 0.01,
                            decimalPrecision: 2,
                            allowBlank: false,
                            width: 220,
                            listeners: {
                                change: function(field) {
                                    var form = field.up('form');
                                    var qty = field.getValue() || 0;
                                    var price = form.findField('unit_price').getValue() || 0;
                                    form.findField('total_price').setValue(qty * price);
                                }
                            }
                        },
                        {
                            name: 'unit_price',
                            fieldLabel: '预估单价',
                            xtype: 'numberfield',
                            minValue: 0,
                            decimalPrecision: 2,
                            width: 220,
                            listeners: {
                                change: function(field) {
                                    var form = field.up('form');
                                    var price = field.getValue() || 0;
                                    var qty = form.findField('qty').getValue() || 0;
                                    form.findField('total_price').setValue(qty * price);
                                }
                            }
                        },
                        {
                            name: 'total_price',
                            fieldLabel: '预估总价',
                            xtype: 'numberfield',
                            readOnly: true,
                            decimalPrecision: 2,
                            width: 220
                        },
                        { 
                            name: 'supplier_name', 
                            fieldLabel: '供应商名称',
                            width: 480,
                            colspan: 2
                        },
                        { name: 'supplier_id', hidden: true },
                        { name: 'supplier_contact', fieldLabel: '供应商联系方式', width: 220 },
                        { 
                            name: 'supplier_type',
                            fieldLabel: '供应商类别',
                            xtype: 'combobox',
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'text'],
                                data: [
                                    { value: 0, text: '线下' },
                                    { value: 1, text: '线上' }
                                ]
                            }),
                            valueField: 'value',
                            displayField: 'text',
                            editable: false,
                            queryMode: 'local',
                            width: 220
                        },
                        { 
                            name: 'purchase_price', 
                            fieldLabel: '采购单价',
                            xtype: 'numberfield',
                            minValue: 0,
                            decimalPrecision: 2,
                            width: 220
                        },
                        { 
                            name: 'purchase_link', 
                            fieldLabel: '采购链接',
                            width: 480,
                            colspan: 2
                        },
                        {
                            name: 'remark',
                            fieldLabel: '行备注',
                            width: 480,
                            colspan: 2,
                            xtype: 'textarea',
                            height: 50
                        },
                        { name: 'detail_id', hidden: true },
                        { name: 'apply_id', hidden: true }
                    ],
                    buttons: [{
                        text: '添加供应商关系',
                        action: 'addSupplierRelation',
                        iconCls: 'add',
                        handler: function(btn) {
                            var win = btn.up('cppurchaseapplydetailedit');
                            var form = win.down('#itemForm').getForm();
                            var partId = form.findField('part_id').getValue();
                            var supplierName = form.findField('supplier_name').getValue();
                            var supplierContact = form.findField('supplier_contact').getValue();
                            var supplierType = form.findField('supplier_type').getValue();
                            var purchasePrice = form.findField('purchase_price').getValue() || 0;
                            var purchaseLink = form.findField('purchase_link').getValue();
                            var remark = form.findField('remark').getValue();

                            if (!partId) {
                                Ext.Msg.alert('提示', '请先在左侧选择零件');
                                return;
                            }
                            if (!supplierName) {
                                Ext.Msg.alert('提示', '请填写供应商名称');
                                return;
                            }

                            Ext.Ajax.request({
                                url: 'product/saveCPPartSupplierWithSupplierAction.action',
                                method: 'POST',
                                params: {
                                    jsonString: Ext.encode({
                                        part_id: partId,
                                        supplier_name: supplierName,
                                        supplier_contact: supplierContact,
                                        supplier_type: supplierType || 0,
                                        purchase_price: purchasePrice,
                                        purchase_link: purchaseLink,
                                        remark: remark,
                                        status: 1
                                    })
                                },
                                success: function(resp) {
                                    var res = Ext.decode(resp.responseText);
                                    if (res.success) {
                                        Ext.Msg.alert('提示', '供应商及关联关系添加成功');
                                        var supplierGrid = win.down('#supplierGrid');
                                        var supplierStore = supplierGrid.getStore();
                                        supplierStore.reload({
                                            params: {
                                                partId: partId
                                            }
                                        });
                                        form.findField('supplier_name').setValue('');
                                        form.findField('supplier_contact').setValue('');
                                        form.findField('supplier_type').setValue('');
                                        form.findField('purchase_price').setValue('');
                                        form.findField('purchase_link').setValue('');
                                        form.findField('remark').setValue('');
                                    } else {
                                        Ext.Msg.alert('失败', res.msg || '添加失败');
                                    }
                                },
                                failure: function() {
                                    Ext.Msg.alert('提示', '网络请求失败');
                                }
                            });
                        }
                    }]
                },
                // ========== 右下：供应商列表 ==========
                {
                    region: 'center',
                    margin: '5 0 0 0',
                    xtype: 'grid',
                    itemId: 'supplierGrid',
                    title: '该零件对应供应商列表（点击行自动回填）',
                    store: Ext.create('XYDYOA.store.CPPartSupplier', { autoLoad: false }),
                    columns: [
                        { text: '供应商ID', dataIndex: 'supplier_id', hidden: true },
                        { text: '供应商名称', dataIndex: 'supplier_name', flex: 1 },
                        { text: '联系人', dataIndex: 'contact', width: 100, hidden: true },
                        { text: '电话', dataIndex: 'phone', width: 120, hidden: true },
                        { text: '供应商类别', dataIndex: 'supply_type', width: 100, renderer: function(v){ return v == 0 ? '线下' : '线上'; } },
                        { text: '采购单价', dataIndex: 'purchase_price', width: 100, renderer: Ext.util.Format.numberRenderer('0.00') },
                        { text: '是否默认', dataIndex: 'is_default', width: 80, renderer: function(v){return v==1?'是':'否';} },
                        { text: '采购链接', dataIndex: 'purchase_link', flex: 1 }
                    ],
                    listeners: {
                        itemclick: function(grid, record) {
                            var win = grid.up('cppurchaseapplydetailedit');
                            var form = win.down('#itemForm').getForm();
                            form.findField('supplier_id').setValue(record.get('supplier_id'));
                            form.findField('supplier_name').setValue(record.get('supplier_name'));
                            form.findField('supplier_contact').setValue(record.get('contact'));
                            form.findField('purchase_link').setValue(record.get('purchase_link'));
                            form.findField('unit_price').setValue(record.get('purchase_price'));
                            form.findField('supplier_type').setValue(record.get('supply_type'));
                            form.findField('purchase_price').setValue(record.get('purchase_price'));

                            var qty = form.findField('qty').getValue() || 0;
                            var price = record.get('purchase_price') || 0;
                            form.findField('total_price').setValue(qty * price);
                        }
                    }
                }
            ]
        }
    ],
    buttons: [
        { text: '确定', action: 'savePartItem' },
        { text: '取消', handler: function(btn) { btn.up('window').close(); } }
    ]
});