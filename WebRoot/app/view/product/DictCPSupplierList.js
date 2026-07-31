Ext.define('XYDYOA.view.product.DictCPSupplierList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.dictcpsupplierlist',
    region: 'center',
    columnLines: true,
    height: 380,
    frame: true,
    store: 'CPSupplier',

    tbar: [
        { xtype: 'button', text: '刷新', action: 'refresh' },
        '-',
        { xtype: 'button', text: '添加', action: 'add' },
        '-',
        { xtype: 'button', text: '修改', action: 'update' },
        '-',
        { xtype: 'button', text: '删除', action: 'del' }
    ],

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: ['->', {
            xtype: 'form',
            frame: true,
            layout: { type: 'table', columns: 5 },
            defaults: { width: 200, labelWidth: 80, labelAlign: 'left' },
            items: [
                { xtype: 'textfield', name: 'supplier_code', fieldLabel: '供应商编码' },
                { xtype: 'textfield', name: 'supplier_name', fieldLabel: '供应商名称' },
                { xtype: 'textfield', name: 'contact', fieldLabel: '联系人' },
                { xtype: 'button', text: '查询', action: 'query', width: 60 },
                { xtype: 'button', text: '重置', action: 'reset', width: 60 }
            ]
        }, '->']
    }],

    selModel: { selType: 'checkboxmodel' },
    bbar: [{ xtype: 'pagingtoolbar', store: 'CPSupplier', displayInfo: true }],

    initComponent: function () {
        this.columns = [
            { header: "ID", align: 'center', flex: 1, dataIndex: 'supplier_id' },
            { header: "供应商编码", align: 'center', flex: 2, dataIndex: 'supplier_code' },
            { header: "供应商名称", align: 'center', flex: 2, dataIndex: 'supplier_name' },
            { header: "联系人", align: 'center', flex: 1, dataIndex: 'contact' },
            { header: "联系电话", align: 'center', flex: 2, dataIndex: 'phone' },
            {
                header: "供应类型",
                align: 'center',
                flex: 1,
                dataIndex: 'supply_type',
                renderer: function(v) {
                    if (v === "1") {
                        return "线下";
                    } else if (v === "2") {
                        return "线上";
                    } else {
                        return ""; // 兼容空值/其他情况
                    }
                }
            },
            { header: "地址", align: 'center', flex: 2, dataIndex: 'address' },
            { 
                header: "状态", align: 'center', flex: 1, dataIndex: 'status',
                renderer: function(v){ return v === 1 ? "启用" : "禁用"; }
            },
            {
                header: "创建时间", 
                align: 'center', 
                flex: 2, 
                dataIndex: 'create_time',
                // 强制格式化显示，无视解析器转换
                renderer: function (value) {
                    if (!value) return "";
                    // 后端已经是标准字符串，直接截取/格式化展示
                    if (Ext.isString(value)) {
                        return value.substring(0, 19);
                    }
                    // 兼容被转成Date对象的情况
                    return Ext.Date.format(new Date(value), 'Y-m-d H:i:s');
                }
            },
            { header: "备注", align: 'center', flex: 2, dataIndex: 'remark' }
        ];
        this.callParent(arguments);
    }
});