/**
 * 零件出库视图
 */
Ext.define('XYDYOA.view.product.CPStockVoucherOutList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockvoucheroutlist',
    region: 'north',
    columnLines: true,
    frame: true,
    split: true,
    height: 300,
    store: 'CPStockVoucherOut',
    buffered: false,
    tbar: [{
        xtype: 'buttongroup',
        columns: 10,
        floatable: true,
        defaults: {
            scale: 'small',
            labelAlign: 'right',
            width: 100
        },
        items: [{
            xtype: 'button',
            text: '刷新',
            iconCls: 'refresh',
            action: 'refreshStockVoucherOut'
        }, {
            xtype: 'button',
            text: '新增出库单',
            iconCls: 'add',
            action: 'addStockVoucherOut'
        }, {
            xtype: 'button',
            text: '修改出库单',
            iconCls: 'edit',
            action: 'updateStockVoucherOut'
        }, {
            xtype: 'button',
            text: '删除出库单',
            iconCls: 'delete1',
            action: 'delStockVoucherOut'
        }, {
            xtype: 'button',
            text: '审核出库单',
            iconCls: 'key',
            action: 'confirmStockVoucherOut'
        }, {
            xtype: 'button',
            text: '打印出库单',
            action: 'printStockVoucherOut'
        }, {
            xtype: 'button',
            text: ''
        }, {
            xtype: 'button',
            text: ''
        }, {
            xtype: 'button',
            text: ''
        }, {
            xtype: 'button',
            text: ''
        }, {
            xtype: 'combobox',
            name: 'acct_type',
            fieldLabel: '出库类型',
            editable: false,
            forceSelection: true,
            store: [
                ['', '全部'],
                ['20', '零件出库'],
                ['21', '整机出库'],
                ['22', '报废出库']
            ],
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            value: '',
            labelWidth: 65,
            width: 200
        }, {
            xtype: 'textfield',
            name: 'project_name',
            fieldLabel: '产品名称',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'textfield',
            name: 'product_model',
            fieldLabel: '产品型号',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'datetimefield',
            name: 'voucher_bdate',
            fieldLabel: '开始日期',
            format: 'Y-m-d',
            colspan: 2,
            labelWidth: 65,
            width: 230,
            value: new Date(new Date() - 1000 * 60 * 60 * 24 * 7)
        }, {
            xtype: 'datetimefield',
            name: 'voucher_edate',
            fieldLabel: '截止日期',
            format: 'Y-m-d',
            labelWidth: 65,
            width: 230,
            value: new Date()
        }, {
            xtype: 'combobox',
            name: 'confirm_flag',
            fieldLabel: '审核状态',
            editable: false,
            forceSelection: true,
            store: [
                ['', '全部'],
                ['0', '未审核'],
                ['1', '已审核'],
                ['2', '已驳回']
            ],
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            value: '',
            labelWidth: 65,
            width: 125
        }, {
            xtype: 'button',
            text: '查询',
            iconCls: 'query',
            action: 'queryStockVoucherOut'
        }, {
            xtype: 'button',
            text: '重置',
            iconCls: 'reset',
            action: 'resetStockVoucherOut'
        }]
    }],
    selType: 'checkboxmodel',
    bbar: [{
        xtype: 'pagingtoolbar',
        store: 'CPStockVoucherOut',
        displayInfo: true
    }],
    selModel: {
        injectCheckbox: 0,
        mode: "MULTI",
        checkOnly: false
    },
    initComponent: function() {
        this.columns = [
            {
                header: "出库ID",
                dataIndex: 'voucher_id',
                align: 'left',
                flex: 1,
                hidden: true
            },
            {
                header: "出库单编号",
                dataIndex: 'voucher_no',
                align: 'left',
                flex: 1.2,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "出库日期",
                dataIndex: 'voucher_date',
                align: 'left',
                flex: 1.5,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + Ext.util.Format.date(value, 'Y-m-d H:i:s') + "</span>";
                }
            },
            {
                header: "产品名称",
                dataIndex: 'project_name',
                align: 'left',
                flex: 1.8,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                    return "<span style=font-size:12px;color:#999999;>无</span>";
                }
            },
            {
                header: "产品型号",
                dataIndex: 'product_model',
                align: 'left',
                flex: 1.2,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "出库类型",
                dataIndex: 'acct_type',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value == '20') return "<span style=font-size:12px;>零件出库</span>";
                    if (value == '21') return "<span style=font-size:12px;>整机出库</span>";
                    if (value == '22') return "<span style=font-size:12px;>报废出库</span>";
                    return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "出库地点",
                dataIndex: 'warehouse_location',
                align: 'left',
                flex: 1.2,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "申请人",
                dataIndex: 'receiver_name',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "申请时间",
                dataIndex: 'receive_time',
                align: 'left',
                flex: 1.5,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + Ext.util.Format.date(value, 'Y-m-d H:i:s') + "</span>";
                }
            },
            {
                header: "出库人",
                dataIndex: 'out_emp_name',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "出库时间",
                dataIndex: 'out_time',
                align: 'left',
                flex: 1.5,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + Ext.util.Format.date(value, 'Y-m-d H:i:s') + "</span>";
                }
            },
            {
                header: "审核状态",
                dataIndex: 'confirm_flag',
                align: 'left',
                flex: 0.8,
                renderer: function(value) {
                    switch (value) {
                        case '0':
                            return "<span style='color:red;font-weight:bold;font-size:12px;'>未审核</span>";
                        case '1':
                            return "<span style='color:green;font-weight:bold;font-size:12px;'>已审核</span>";
                        case '2':
                            return "<span style='color:orange;font-weight:bold;font-size:12px;'>已驳回</span>";
                        default:
                            return "<span style='color:red;font-weight:bold;font-size:12px;'>异常值</span>";
                    }
                }
            },
            {
                header: "审核人",
                dataIndex: 'confirm_emp_name',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "审核日期",
                dataIndex: 'confirm_date',
                align: 'left',
                flex: 1.5,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + Ext.util.Format.date(value, 'Y-m-d H:i:s') + "</span>";
                }
            },
            {
                header: "备注",
                dataIndex: 'remark',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            }
        ];
        this.callParent(arguments);
    }
});