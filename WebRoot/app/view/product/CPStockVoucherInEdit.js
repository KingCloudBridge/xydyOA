/**
 * 零件入库单编辑窗口
 */
Ext.define('XYDYOA.view.product.CPStockVoucherInEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpstockvoucherinedit',
    width: 980,
    height: 620,
    modal: true,
    layout: 'border',
    title: '新建入库单',

    items: [
        // 主表头部信息
        {
            region: 'north',
            height: 240,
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
                fieldLabel: '入库单号',
                readOnly: true,
                value: '自动生成'
            }, {
                xtype: 'datefield',
                name: 'voucher_date',
                fieldLabel: '入库日期',
                format: 'Y-m-d',
                submitFormat: 'Y-m-d H:i:s',  // ✅ 提交完整格式
                value: new Date()
            }, {
                xtype: 'textfield',
                name: 'order_no',
                fieldLabel: '关联订单号',
                hidden: true
            }, {
                xtype: 'textfield',
                name: 'project_name',
                fieldLabel: '项目名称'
            }, {
                xtype: 'textfield',
                name: 'receiver',
                fieldLabel: '收货人'
            }, {
                xtype: 'datefield',
                name: 'receive_time',
                fieldLabel: '收货日期',
                format: 'Y-m-d',
                submitFormat: 'Y-m-d H:i:s',  // ✅ 提交完整格式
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
                fieldLabel: '入库说明',
                width: 590,
                height: 45,
                colspan: 2
            }, {
                xtype: 'textfield',
                name: 'voucher_id',
                hidden: true
            }, {
                xtype: 'textfield',
                name: 'acct_type',
                hidden: true,
                value: '10'
            }, {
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
            title: '入库物料明细',
            store: 'CPStockVoucherDetailIn',
            tbar: [{
                text: '添加零件',
                iconCls: 'add',
                action: 'addDetailRowIn'
            }, {
                text: '删除行',
                iconCls: 'delete1',
                action: 'delDetailRowIn'
            }, {
                text: '清空明细',
                iconCls: 'remove',
                action: 'clearDetailIn'
            }, '->', {
                text: '从BOM加载',
                iconCls: 'load',
                action: 'loadBomIn',
                hidden: true
            }],
            columns: [{
                header: "序号",
                xtype: 'rownumberer',
                width: 45,
                align: 'center'
            }, {
                header: "零件图号",
                dataIndex: 'part_code',
                align: 'center',
                flex: 1.4,
                hidden: true
            }, {
                header: "物料名称",
                dataIndex: 'part_name',
                align: 'center',
                flex: 1.8
            }, {
                header: "规格",
                dataIndex: 'part_spec',
                align: 'center',
                flex: 1.4
            }, {
                header: "stock_type",
                dataIndex: 'stock_type',
                align: 'center',
                flex: 1.4,
                hidden: true
            }, {
                header: "设备序列号",
                dataIndex: 'sn_code',
                align: 'center',
                flex: 1.4,
                editor: { xtype: 'textfield' },
                renderer: function(value, meta, record) {
                    var stockType = record.get('stock_type');
                    if (stockType == 1 && (!value || value.trim() === '')) {
                        meta.tdStyle = 'border: 2px solid red !important;';
                        return "<span style='color:red;font-weight:bold;'>请填写序列号</span>";
                    }
                    return value || '';
                }
            }, {
                header: "单位",
                dataIndex: 'unit',
                align: 'center',
                flex: 0.7
            }, {
                header: "计划数量",
                dataIndex: 'need_qty',
                align: 'center',
                flex: 0.9,
                editor: { xtype: 'numberfield', minValue: 0.01, allowBlank: false },
                renderer: function(v) { return '<b>' + v + '</b>'; }
            }, {
                header: "实际数量",
                dataIndex: 'acct_qty',
                align: 'center',
                flex: 0.9,
                editor: { xtype: 'numberfield', minValue: 0.01, allowBlank: false },
                renderer: function(value, meta, record) {
                    var need = record.get('need_qty') || 0;
                    var acct = value || 0;
                    var color = (acct != need) ? 'red' : 'green';
                    return "<span style='color:" + color + ";font-weight:bold;'>" + value + "</span>";
                }
            }, {
                header: "批次号",
                dataIndex: 'batch_no',
                align: 'center',
                flex: 1.2,
                hidden: true
            }, {
                // ✅ 明细中的仓库字段也使用 CPWarehouse Store
                header: "仓库",
                dataIndex: 'warehouse',
                align: 'center',
                flex: 1.2,
                editor: {
                    xtype: 'combobox',
                    store: 'CPWarehouse',  // 使用 CPWarehouse Store
                    valueField: 'value',
                    displayField: 'text',
                    editable: false,
                    queryMode: 'local'
                },
                renderer: function(value) {
                    if (value == '公司本部') return '公司本部';
                    if (value == '燕郊工厂') return '燕郊工厂';
                    return value || '';
                }
            }, {
                header: "备注",
                dataIndex: 'remark',
                align: 'center',
                flex: 1.2
            }],
            plugins: [{ ptype: 'cellediting', clicksToEdit: 2 }]
        }
    ],

    buttons: [{
        text: '保存入库单',
        action: 'saveStockVoucherIn'
    }, {
        text: '取消',
        handler: function(btn) { btn.up('window').close(); }
    }]
});