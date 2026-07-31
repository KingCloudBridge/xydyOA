/**
 * 零件出库明细视图
 */
Ext.define('XYDYOA.view.product.CPStockVoucherDetailOutList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpstockvoucherdetailoutlist',
    region: 'center',
    columnLines: true,
    frame: true,
    split: true,
    store: 'CPStockVoucherDetailOut',
    title: '出库单明细',
    initComponent: function() {
        this.columns = [{
            header: "明细ID",
            dataIndex: 'item_id',
            align: 'left',
            flex: 1,
            hidden: true
        }, {
            header: "零件ID",
            dataIndex: 'part_id',
            align: 'left',
            flex: 1,
            hidden: true
        }, {
            header: "零件编码",
            dataIndex: 'part_code',
            align: 'left',
            flex: 1
        }, {
            header: "物料名称",
            dataIndex: 'part_name',
            align: 'left',
            flex: 1.8,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "物料规格",
            dataIndex: 'part_spec',
            align: 'left',
            flex: 1.4,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "单位",
            dataIndex: 'unit',
            align: 'center',
            flex: 0.7,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;'>" + value + "</span>" : "";
            }
        }, {
            header: "出库数量",
            dataIndex: 'acct_qty',
            align: 'right',
            flex: 0.9,
            renderer: function(value) {
                return value ? "<span style='font-size:12px;font-weight:bold;'>" + Ext.util.Format.number(value, '0.00') + "</span>" : "0.00";
            }
        }, {
            header: "产品序列号",
            dataIndex: 'sn_code',
            align: 'left',
            flex: 1.2,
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