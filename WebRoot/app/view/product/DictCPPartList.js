Ext.define('XYDYOA.view.product.DictCPPartList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.dictcppartlist',
    region: 'center',
    columnLines: true,
    height: 380,
    frame: true,
    store: 'CPPart',

    // 按钮栏
    tbar: [
        { xtype: 'button', text: '刷新', action: 'refresh' },
        '-',
        { xtype: 'button', text: '添加', action: 'add' },
        '-',
        { xtype: 'button', text: '修改', action: 'update' },
        '-',
        { xtype: 'button', text: '删除', action: 'del' },
        '-',
        { xtype: 'button', text: '详情', action: 'detail' }
    ],

    // 查询栏（在按钮下面）
    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: ['->', {
            xtype: 'form',
            frame: true,
            layout: { type: 'table', columns: 4 },
            defaults: { width: 200, labelWidth: 100, labelAlign: 'left' },
            items: [
                { xtype: 'textfield', name: 'part_code', fieldLabel: '零件图号' },
                { xtype: 'textfield', name: 'part_name', fieldLabel: '零件名称' },
                { xtype: 'button', text: '查询', action: 'query', width: 60 },
                { xtype: 'button', text: '重置', action: 'reset', width: 60 }
            ]
        }, '->']
    }],

    selModel: { selType: 'checkboxmodel' },
    bbar: [{ xtype: 'pagingtoolbar', store: 'CPPart', displayInfo: true }],

    initComponent: function () {
        this.columns = [
            { header: "ID", align: 'center', flex: 1, dataIndex: 'part_id' },
            { header: "零件编码", align: 'center', flex: 2, dataIndex: 'part_code' },
            { header: "零件名称", align: 'center', flex: 2, dataIndex: 'part_name' },
            { header: "零件类型", align: 'center', flex: 2, dataIndex: 'part_type' },
            { header: "规格型号", align: 'center', flex: 2, dataIndex: 'part_spec' },
            { header: "单位", align: 'center', flex: 1, dataIndex: 'unit' },
            // ========== 修改后的来源列，增加renderer映射数字转中文 ==========
            {
                header: "来源",
                align: 'center',
                flex: 2,
                dataIndex: 'source_type',
                renderer: function (v) {
                    var map = {
                        1: '标准件',
                        2: '外购件',
                        3: '加工件',
                        4: '待加工外购件'
                    };
                    // 匹配到则返回中文，无匹配返回原值
                    return map[v] || v;
                }
            },
            { header: "库存类型", align: 'center', flex: 1, dataIndex: 'stock_type',
                renderer: function(v){ return v==1 ? "高值" : "低值"; }
            },
            { header: "状态", align: 'center', flex: 1, dataIndex: 'status',
                renderer: function(v){ return v==0 ? "正常" : "停用"; }
            },
            { header: "创建时间", align: 'center', flex: 2, dataIndex: 'create_time' },
            { header: "更新时间", align: 'center', flex: 2, dataIndex: 'update_time' },
            { header: "备注", align: 'center', flex: 2, dataIndex: 'remark' }
        ];
        this.callParent(arguments);
    }
});