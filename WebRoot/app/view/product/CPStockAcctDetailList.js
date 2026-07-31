/**
 * 零件库存台账查询视图
 */
Ext.define('XYDYOA.view.product.CPStockAcctDetailList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockacctdetaillist',
    region: 'center',
    columnLines: true,
    frame: true,
    store: 'CPStockAcctDetail',
    buffered: false,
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
            action: 'refreshStockAcct'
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
            xtype: 'textfield',
            name: 'part_code',
            fieldLabel: '零件编码',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'textfield',
            name: 'part_name',
            fieldLabel: '零件名称',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'button',
            text: '查询',
            iconCls: 'query',
            action: 'queryStockAcct'
        }, {
            xtype: 'button',
            text: '重置',
            iconCls: 'reset',
            action: 'resetStockAcct'
        }]
    }],
    bbar: [{
        xtype: 'pagingtoolbar',
        store: 'CPStockAcctDetail',
        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
            header: "零件编码",
            dataIndex: 'part_code',
            align: 'left',
            flex: 1.5,
            renderer: function(value) {
                if (value != null)
                    return "<span style='font-size:12px;'>" + value + "</span>";
            }
        }, {
            header: "零件名称",
            dataIndex: 'part_name',
            align: 'left',
            flex: 2,
            renderer: function(value) {
                if (value != null)
                    return "<span style='font-size:12px;'>" + value + "</span>";
            }
        }, {
            header: "规格",
            dataIndex: 'part_spec',
            align: 'left',
            flex: 1.5,
            renderer: function(value) {
                if (value != null)
                    return "<span style='font-size:12px;'>" + value + "</span>";
            }
        }, {
            header: "单位",
            dataIndex: 'unit',
            align: 'center',
            flex: 0.5,
            renderer: function(value) {
                if (value != null)
                    return "<span style='font-size:12px;'>" + value + "</span>";
            }
        }, {
            header: "当前库存",
            dataIndex: 'current_qty',
            align: 'right',
            flex: 1,
            renderer: function(value) {
                if (value != null) {
                    var color = value <= 0 ? 'red' : '#0066CC';
                    return "<span style='font-size:12px;font-weight:bold;color:" + color + ";'>" + Ext.util.Format.number(value, '0.00') + "</span>";
                }
                return "<span style='font-size:12px;color:#999999;'>0.00</span>";
            }
        }];
        this.callParent(arguments);
    }
});