/**
 * 零件出入库流水明细视图
 */
Ext.define('XYDYOA.view.product.CPStockAcctFlowList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockacctflowlist',
    columnLines: true,
    frame: true,
    store: 'CPStockAcctFlow',
    selModel: { selType: 'checkboxmodel' },
    tbar: [{
        xtype: 'buttongroup',
        columns: 8,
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
            action: 'refreshStockAcctFlow'
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'datefield',
            name: 'bdate',
            fieldLabel: '开始日期',
            labelWidth: 65,
            width: 200,
            format: 'Y-m-d'
        }, {
            xtype: 'datefield',
            name: 'edate',
            fieldLabel: '结束日期',
            labelWidth: 65,
            width: 200,
            format: 'Y-m-d'
        }, {
            xtype: 'button',
            text: '查询',
            iconCls: 'query',
            action: 'queryStockAcctFlow'
        }, {
            xtype: 'button',
            text: '重置',
            iconCls: 'reset',
            action: 'resetStockAcctFlow'
        }]
    }],
    bbar: [{
        xtype: 'pagingtoolbar',
        store: 'CPStockAcctFlow',
        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
            header: '日期',
            align: 'center',
            flex: 2,
            dataIndex: 'operate_time',
            renderer: function(value) {
                if (value != null) {
                    return Ext.Date.format(new Date(value), "Y-m-d H:i");
                } else {
                    return '';
                }
            }
        }, {
            header: '业务类型',
            align: 'center',
            flex: 1.5,
            dataIndex: 'acct_type',
            renderer: function(value) {
                if (value == '10' || value == '1') {
                    return "<span style='color:green;font-weight:bold;'>入库</span>";
                } else if (value == '20' || value == '2') {
                    return "<span style='color:red;font-weight:bold;'>出库</span>";
                } else {
                    return value;
                }
            }
        }, {
            header: '数量',
            align: 'center',
            flex: 1,
            dataIndex: 'acct_qty',
            renderer: function(value) {
                if (value != null) {
                    return Ext.util.Format.number(value, '0.00');
                }
                return '0.00';
            }
        }, {
            header: '序列号',
            align: 'center',
            flex: 1.5,
            dataIndex: 'sn_code',
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: '出入库单据号',
            align: 'center',
            flex: 2,
            dataIndex: 'voucher_no'
        }, {
            header: '订单号',
            align: 'center',
            flex: 2,
            dataIndex: 'order_no'
        }, {
            header: '备注',
            align: 'center',
            flex: 2,
            dataIndex: 'remark'
        }];
        this.callParent(arguments);
    }
});