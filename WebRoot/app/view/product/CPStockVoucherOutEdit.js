/**
 * 零件出库单编辑窗口
 */
Ext.define('XYDYOA.view.product.CPStockVoucherOutEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpstockvoucheroutedit',
    width: 980,
    height: 620,
    modal: true,
    layout: 'border',
    title: '新建出库单',

    items: [
        // 主表头部信息
        {
            region: 'north',
            height: 270,
            xtype: 'form',
            itemId: 'mainForm',
            frame: true,
            layout: 'column',
            defaults: {
                labelWidth: 85,
                margin: '5 10',
                width: 290
            },
            items: [{
                xtype: 'textfield',
                name: 'voucher_no',
                fieldLabel: '出库单号',
                readOnly: true,
                value: '自动生成'
            }, {
                xtype: 'combobox',
                name: 'acct_type',
                fieldLabel: '出库类型',
                editable: false,
                forceSelection: true,
                store: [
                    ['20', '零件出库'],
                    ['21', '整机出库'],
                    ['22', '报废出库']
                ],
                displayField: 'name',
                valueField: 'code',
                queryMode: 'local',
                allowBlank: false,
                value: '20'
            }, {
                xtype: 'datetimefield',
                name: 'voucher_date',
                fieldLabel: '出库日期',
                format: 'Y-m-d H:i:s',
                value: new Date()
            }, {
                xtype: 'textfield',
                name: 'project_name',
                fieldLabel: '产品名称'
            }, {
                xtype: 'textfield',
                name: 'product_model',
                fieldLabel: '产品型号'
            }, {
                xtype: 'textfield',
                name: 'order_no',
                fieldLabel: '关联订单号'
            }, {
                // ⭐ 出库地点下拉框（参考你提供的格式）
                xtype: 'combobox',
                name: 'warehouse_location',
                fieldLabel: '出库地点',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'text'],
                    data: [
                        { value: '公司本部', text: '公司本部' },
                        { value: '燕郊工厂', text: '燕郊工厂' }
                    ]
                }),
                valueField: 'value',
                displayField: 'text',
                editable: false,
                queryMode: 'local',
                allowBlank: true,
                value: '公司本部'
            }, {
                xtype: 'textfield',
                name: 'receiver',
                fieldLabel: '申请人'
            }, {
                xtype: 'datetimefield',
                name: 'receive_time',
                fieldLabel: '申请时间',
                format: 'Y-m-d H:i:s',
                value: new Date()
            }, {
                xtype: 'textfield',
                name: 'out_emp',
                fieldLabel: '出库人'
            }, {
                xtype: 'datetimefield',
                name: 'out_time',
                fieldLabel: '出库时间',
                format: 'Y-m-d H:i:s',
                value: new Date()
            }, {
                xtype: 'textfield',
                name: 'opt_emp',
                fieldLabel: '操作人',
                readOnly: true,
                value: Ext.util.Cookies.get('empName') || ''
            }, {
                xtype: 'textarea',
                name: 'remark',
                fieldLabel: '出库说明',
                width: 590,
                height: 45,
                colspan: 2
            }, {
                xtype: 'textfield',
                name: 'voucher_id',
                hidden: true
            },
            {
                xtype: 'textfield',
                name: 'confirm_flag',
                hidden: true,
                value: '0'
            }]
        },
        // 明细表格 - 使用全局 Store
        {
            region: 'center',
            xtype: 'grid',
            itemId: 'detailGrid',
            title: '出库物料明细',
            store: 'CPStockVoucherDetailOut',
            tbar: [{
                text: '添加零件',
                iconCls: 'add',
                action: 'addDetailRowOut'
            }, {
                text: '删除行',
                iconCls: 'delete1',
                action: 'delDetailRowOut'
            }, {
                text: '清空明细',
                iconCls: 'remove',
                action: 'clearDetailOut'
            }, '->', {
                text: '从BOM加载',
                iconCls: 'load',
                action: 'loadBomOut'
            }],
            columns: [{
                header: "序号",
                xtype: 'rownumberer',
                width: 45,
                align: 'center'
            },{
                header: "零件ID",
                dataIndex: 'part_id',
                align: 'center',
                flex: 0.8,
                hidden: true
            }, {
                header: "物料名称",
                dataIndex: 'part_name',
                align: 'center',
                flex: 1.8
            }, {
                header: "物料规格",
                dataIndex: 'part_spec',
                align: 'center',
                flex: 1.4
            }, {
                header: "物料型号",
                dataIndex: 'part_code',
                align: 'center',
                flex: 1.4
            }, {
                header: "单位",
                dataIndex: 'unit',
                align: 'center',
                flex: 0.7
            }, {
                header: "数量",
                dataIndex: 'acct_qty',
                align: 'center',
                flex: 0.9,
                editor: { xtype: 'numberfield', minValue: 0.01, allowBlank: false },
                renderer: function(v) { return '<b>' + v + '</b>'; }
            }, {
                header: "产品序列号",
                dataIndex: 'sn_code',
                align: 'center',
                flex: 1.2,
                editor: {
                    xtype: 'combobox',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['sn_code'],
                        data: []
                    }),
                    valueField: 'sn_code',
                    displayField: 'sn_code',
                    editable: true,
                    queryMode: 'local',
                    forceSelection: false,
                    triggerAction: 'all',
                    listeners: {
                        beforequery: function(queryEvent) {
                            var combo = queryEvent.combo;
                            
                            // 【修改1】通过 Grid 的编辑插件获取当前正在编辑的行记录
                            var grid = combo.up('grid');
                            var editingPlugin = grid.getPlugin('cellediting');
                            var record = editingPlugin && editingPlugin.context ? editingPlugin.context.record : null;
                            
                            if (!record) return false; // 无当前行记录，阻止查询
                            var partId = record.get('part_id');
                            if (!partId) return false; // 无零件ID，阻止查询
            
                            combo.getStore().removeAll();
                            Ext.Ajax.request({
                                url: 'product/getSnCodeByPartIdAction.action',
                                method: 'POST',
                                params: {
                                    jsonString: Ext.encode({ part_id: partId })
                                },
                                success: function(response) {
                                    var data = Ext.decode(response.responseText);
                                    if (data && data.length > 0) {
                                        var storeData = [];
                                        Ext.each(data, function(sn) {
                                            storeData.push({ sn_code: sn });
                                        });
                                        combo.getStore().loadData(storeData);
                                        // 数据加载完成后，手动展开下拉框
                                        combo.expand(); 
                                    }
                                }
                            });
                            // 阻止默认的查询行为，避免与异步加载冲突
                            return false; 
                        }
                    }
                },
                renderer: function(value) {
                    return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
                }
            }, {
                header: "备注",
                dataIndex: 'remark',
                align: 'center',
                flex: 1.2,
                editor: { xtype: 'textfield' }
            }],
            // 【修改2】显式指定 pluginId，确保可以通过 grid.getPlugin('cellediting') 获取
            plugins: [{ 
                ptype: 'cellediting', 
                clicksToEdit: 2,
                pluginId: 'cellediting' 
            }]
        }
    ],

    buttons: [{
        text: '保存出库单',
        action: 'saveStockVoucherOut'
    }, {
        text: '取消',
        handler: function(btn) { btn.up('window').close(); }
    }]
});