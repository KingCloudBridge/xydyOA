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
                fieldLabel: '出库单号',
                readOnly: true,
                value: '自动生成'
            }, {
                xtype: 'datetimefield',
                name: 'voucher_date',
                fieldLabel: '出库日期',
                format: 'Y-m-d H:i:s',
                value: new Date()
            }, {
                xtype: 'textfield',
                name: 'order_no',
                fieldLabel: '关联订单号'
            }, {
                xtype: 'textfield',
                name: 'project_name',
                fieldLabel: '项目名称'
            }, {
                xtype: 'textfield',
                name: 'warehouse_location',
                fieldLabel: '仓库位置'
            }, {
                xtype: 'textfield',
                name: 'receiver',
                fieldLabel: '领用人'
            }, {
                xtype: 'datetimefield',
                name: 'receive_time',
                fieldLabel: '领用日期',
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
                name: 'voucher_id',
                xtype: 'textfield',
                hidden: true
            }, {
                name: 'acct_type',
                xtype: 'textfield',
                hidden: true,
                value: '20'
            }, {
                name: 'confirm_flag',
                xtype: 'textfield',
                hidden: true,
                value: '0'
            }]
        },
        // 明细表格
        {
            region: 'center',
            xtype: 'grid',
            itemId: 'detailGrid',
            title: '出库物料明细',
            store: Ext.create('Ext.data.Store', {
                fields: ['item_id', 'voucher_id', 'part_id', 'part_code', 'part_name', 'part_spec',
                         'unit', 'acct_qty', 'batch_no', 'warehouse', 'supplier_id', 'supplier_name', 'remark']
            }),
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
            }, {
                header: "voucher_id",
                dataIndex: 'voucher_id',
                hidden: true
            }, {
                header: "零件图号",
                dataIndex: 'part_code',
                align: 'center',
                flex: 1.4
            }, {
                header: "零件名称",
                dataIndex: 'part_name',
                align: 'center',
                flex: 1.8
            }, {
                header: "规格",
                dataIndex: 'part_spec',
                align: 'center',
                flex: 1.4
            }, {
                header: "单位",
                dataIndex: 'unit',
                align: 'center',
                flex: 0.7
            }, {
                header: "出库数量",
                dataIndex: 'acct_qty',
                align: 'center',
                flex: 0.9,
                editor: { xtype: 'numberfield', minValue: 0.01, allowBlank: false },
                renderer: function(v) { return '<b>' + v + '</b>'; }
            }, {
                header: "批次号",
                dataIndex: 'batch_no',
                align: 'center',
                flex: 1.2
            }, {
                header: "仓库",
                dataIndex: 'warehouse',
                align: 'center',
                flex: 1.2
            }, {
                header: "供应商",
                dataIndex: 'supplier_name',
                align: 'center',
                flex: 1.4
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
        text: '保存出库单',
        action: 'saveStockVoucherOut'
    }, {
        text: '取消',
        handler: function(btn) { btn.up('window').close(); }
    }]
});