/**
 * 零件入库明细视图
 */
Ext.define('XYDYOA.view.product.CPStockVoucherDetailInList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockvoucherdetailinlist',
    region: 'center',
    columnLines: true,
    frame: true,
    split: true,
    store: 'CPStockVoucherDetailIn',
    title: '入库单明细',
    initComponent: function() {
        this.columns = [{
            header: "明细ID",
            dataIndex: 'item_id',
            align: 'left',
            flex: 1,
            hidden: true
        },{
            header: "零件图号",
            dataIndex: 'part_code',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            },
            hidden:true
        }, {
            header: "物料名称",
            dataIndex: 'part_name',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "规格",
            dataIndex: 'part_spec',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "批次号",
            dataIndex: 'batch_no',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            },
            hidden:true          
        }, {
            header: "仓库",
            dataIndex: 'warehouse',
            align: 'left',
            flex: 0.8,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "设定数量",
            dataIndex: 'need_qty',
            align: 'right',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + Ext.util.Format.number(value, '0.00') + "</span>" : "0.00";
            }
        }, {
            header: "入库数量",
            dataIndex: 'acct_qty',
            align: 'right',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + Ext.util.Format.number(value, '0.00') + "</span>" : "0.00";
            }
        }, {
            header: "单位",
            dataIndex: 'unit',
            align: 'center',
            flex: 0.5,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "单价",
            dataIndex: 'unit_price',
            align: 'right',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + Ext.util.Format.number(value, '0.00') + "</span>" : "0.00";
            },
            hidden:true
        }, {
            header: "总价",
            dataIndex: 'total_price',
            align: 'right',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + Ext.util.Format.number(value, '0.00') + "</span>" : "0.00";
            },
            hidden:true
        }, {
            header: "供应商",
            dataIndex: 'supplier_name',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            },
            hidden:true
        }, {
            header: "序列号SN",
            dataIndex: 'sn_code',
            align: 'left',
            flex: 1,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "物料备注",
            dataIndex: 'remark',
            align: 'left',
            flex: 1.2,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }];
        this.callParent(arguments);
    }
});