/**
 * 零件入库视图
 */
Ext.define('XYDYOA.view.product.CPStockVoucherInList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockvoucherinlist',
    region: 'north',
    columnLines: true,
    frame: true,
    split: true,
    height: 280,
    store: 'CPStockVoucherIn',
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
            action: 'refreshStockVoucherIn'
        }, {
            xtype: 'button',
            text: '新增入库单',
            iconCls: 'add',
            action: 'addStockVoucherIn'
        }, {
            xtype: 'button',
            text: '修改入库单',
            iconCls: 'edit',
            action: 'updateStockVoucherIn'
        }, {
            xtype: 'button',
            text: '删除入库单',
            iconCls: 'delete1',
            action: 'delStockVoucherIn'
        }, {
            xtype: 'button',
            text: '审核入库单',
            iconCls: 'key',
            action: 'confirmStockVoucherIn'
        }, {
            xtype: 'button',
            text: '打印入库单',
            action: 'printStockVoucherIn'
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
            xtype: 'combo',
            fieldLabel: '入库类型',
            name: 'acct_type',
            editable: false,
            store: Ext.create('Ext.data.Store', {
                fields: ['code', 'name'],
                data: [
                    ['01', '采购入库'],
                    ['02', '装配入库'],
                    ['03', '调拨入库'],
                    ['04', '退货入库']
                ]
            }),
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            value: '',
            colspan: 2,
            labelWidth: 65,
            width: 200
        }, {
            xtype: 'textfield',
            name: 'project_name',
            fieldLabel: '项目名称',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'datetimefield',
            name: 'voucher_bdate',
            fieldLabel: '开始日期',
            format: 'Y-m-d H:i:s',
            colspan: 2,
            labelWidth: 65,
            width: 230,
            value: new Date(new Date() - 1000 * 60 * 60 * 24 * 7)
        }, {
            xtype: 'datetimefield',
            name: 'voucher_edate',
            fieldLabel: '截止日期',
            format: 'Y-m-d H:i:s',
            labelWidth: 65,
            width: 230,
            value: new Date()
        }, {
            xtype: 'combo',
            fieldLabel: '入库单状态',
            name: 'confirm_flag',
            editable: false,
            store: Ext.create('Ext.data.Store', {
                fields: ['code', 'name'],
                data: [
                    ['0', '未审核'],
                    ['1', '已审核'],
                    ['', '全部']
                ]
            }),
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            labelWidth: 65,
            width: 125,
            value: ''
        }, {
            xtype: 'button',
            text: '查询',
            iconCls: 'query',
            action: 'queryStockVoucherIn'
        }, {
            xtype: 'button',
            text: '重置',
            iconCls: 'reset',
            action: 'resetStockVoucherIn'
        }]
    }],
    selType: 'checkboxmodel',
    bbar: [{
        xtype: 'pagingtoolbar',
        store: 'CPStockVoucherIn',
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
                header: "入库ID",
                dataIndex: 'voucher_id',
                align: 'left',
                flex: 1,
                hidden: true
            },
            {
                header: "入库单编号",
                dataIndex: 'voucher_no',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "入库日期",
                dataIndex: 'voucher_date',
                align: 'left',
                flex: 1,
                xtype: 'datecolumn',
                format: 'Y-m-d H:i:s',
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + Ext.util.Format.date(value, 'Y-m-d H:i:s') + "</span>";
                }
            },
            {
                header: "入库类型",
                dataIndex: 'acct_type',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value == '01') return "<span style=font-size:12px;>采购入库</span>";
                    if (value == '02') return "<span style=font-size:12px;>装配入库</span>";
                    if (value == '03') return "<span style=font-size:12px;>调拨入库</span>";
                    if (value == '04') return "<span style=font-size:12px;>退货入库</span>";
                    return "<span style=font-size:12px;></span>";
                }
            },
            {
                header: "项目名称",
                dataIndex: 'project_name',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                    return "<span style=font-size:12px;color:#999999;>无</span>";
                }
            },
            {
                header: "仓库位置",
                dataIndex: 'warehouse_location',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "收货人",
                dataIndex: 'receiver',
                align: 'left',
                flex: 1,
                renderer: function(value) {
                    if (value != null)
                        return "<span style=font-size:12px;>" + value + "</span>";
                }
            },
            {
                header: "审核状态",
                dataIndex: 'confirm_flag',
                align: 'left',
                flex: 1,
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
                dataIndex: 'confirm_emp',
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
                flex: 1,
                xtype: 'datecolumn',
                format: 'Y-m-d H:i:s',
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