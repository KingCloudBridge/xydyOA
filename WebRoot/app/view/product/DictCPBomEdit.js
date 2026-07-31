Ext.define('XYDYOA.view.product.DictCPBomEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcpbomedit',
    width: 720,
    height: 620,
    modal: true,
    layout: 'border',
    items: [
        // 1. 上方：主表头部信息
        {
            region: 'north',
            height: 260,
            xtype: 'form',
            itemId: 'mainForm',
            frame: true,
            defaults: {
                xtype: 'textfield',
                labelWidth: 110,
                width: 320,
                margin: '8 5'
            },
            layout: {
                type: 'table',
                columns: 2
            },
            items: [
                {name: 'product_code', fieldLabel: '产品编码', allowBlank: false},
                {name: 'product_name', fieldLabel: '产品名称', allowBlank: false},
                {name: 'part_id', fieldLabel: '零件ID', allowBlank: false, xtype: 'numberfield', hidden: true},
                {name: 'part_code', fieldLabel: '零件图号', allowBlank: false},
                {name: 'part_name', fieldLabel: '零件名称'},
                {name: 'part_spec', fieldLabel: '零件规格'},
                {name: 'need_qty', fieldLabel: '单台需用数量', allowBlank: false, xtype: 'numberfield', decimalPrecision: 2},
                {name: 'bom_version', fieldLabel: 'BOM版本'},
                // 【修改点】：使用 colspan: 2 独占两列，使用 anchor: '100%' 自动撑满整行宽度
                {name: 'remark', fieldLabel: '备注', colspan: 2, anchor: '100%', xtype: 'textarea', height: 80},
                {name: 'bom_id', hidden: true}
            ]
        },
     // 2. 下方：零件列表
        {
            region: 'center',
            xtype: 'grid',
            itemId: 'partListGrid',
            title: '关联零件列表',
            store: 'CPPart',
            columns: [
                {header: "序号", xtype: 'rownumberer', width: 45, align: 'center'},
                {header: "零件ID", dataIndex: 'part_id', flex: 1, align: 'center', hidden: true},
                {header: "零件图号", dataIndex: 'part_code', flex: 1.5, align: 'center'},
                {header: "零件名称", dataIndex: 'part_name', flex: 2, align: 'center'},
                {header: "零件规格", dataIndex: 'part_spec', flex: 1.5, align: 'center'},
                {header: "单位", dataIndex: 'unit', flex: 1, align: 'center'}
            ],
            tbar: [
                {
                    xtype: 'textfield',
                    itemId: 'partSearchField',
                    emptyText: '输入零件图号/名称搜索...',
                    width: 220
                },
                {
                    text: '查询', 
                    iconCls: 'search', 
                    action: 'queryPart'
                },
                '-',
                {
                    text: '清除过滤',
                    iconCls: 'remove',
                    action: 'clearPartFilter'
                }
            ]
        }
    ],
    buttons: [
        {text: '保存', action: 'save'},
        {text: '取消', handler: function(btn) { btn.up('window').close(); }}
    ]
});