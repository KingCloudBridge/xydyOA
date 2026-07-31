Ext.define('XYDYOA.view.product.DictCPPartDetail', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcppartdetail',
    width: 980,
    height: 650,
    modal: true,
    layout: 'border',
    title: '零件详情与供应商维护',
    partId: null,
    items: [
        // 上部：零件基础信息只读表单
        {
            region: 'north',
            height: 180,
            split: true,
            xtype: 'form',
            frame: true,
            itemId: 'partBaseForm',
            defaults: {
                xtype: 'textfield',
                labelWidth: 100,
                width: 240,
                margin: '6 4'
            },
            layout: {
                type: 'table',
                columns: 3
            },
            items: [
                { name: 'part_id', fieldLabel: '零件ID', hidden: true },
                { name: 'part_name', fieldLabel: '零件名称', readOnly: true },
                { name: 'spec', fieldLabel: '规格型号', readOnly: true },
                { name: 'unit', fieldLabel: '单位', readOnly: true },
                { name: 'figure_no', fieldLabel: '图号', readOnly: true },
                { name: 'material', fieldLabel: '材质', readOnly: true },
                { name: 'status', fieldLabel: '零件状态', readOnly: true },
                {
                    name: 'remark',
                    fieldLabel: '零件备注',
                    colspan: 3,
                    width: 740,
                    xtype: 'textarea',
                    height: 60,
                    readOnly: true
                }
            ]
        },
        // 下部：零件供应商关联Grid（无Store，仅界面预览）
        {
            region: 'center',
            xtype: 'grid',
            itemId: 'partSupplierGrid',
            frame: true,
            // 移除所有store配置，仅空面板预览布局
            tbar: [
                { text: '新增供应商关联', action: 'addPartSupplier' },
                { text: '编辑', action: 'editPartSupplier' },
                { text: '删除', action: 'delPartSupplier' }
            ],
            columns: [
                { text: '主键ID', dataIndex: 'ps_id', hidden: true },
                { text: '供应商ID', dataIndex: 'supplier_id', hidden: true },
//                { text: '供应商编码', dataIndex: 'supplier_code', width: 120 },
                { text: '供应商名称', dataIndex: 'supplier_name', flex: 1 },
                { text: '采购单价', dataIndex: 'purchase_price', width: 110 },
                { text: '供应类型', dataIndex: 'supply_type', width: 100,
                    renderer: function(v){
                        if(v === 1) return '线下';
                        if(v === 2) return '线上';
                        return '';
                    }
                },
                { text: '是否默认', dataIndex: 'is_default', width: 90,
                    renderer: function(v){
                        return v === 1 ? '是' : '否';
                    }
                },
                { text: '状态', dataIndex: 'status', width: 80,
                    renderer: function(v){
                        return v === 1 ? '启用' : '禁用';
                    }
                },
                { text: '采购链接', dataIndex: 'purchase_link', width: 220 }
            ]
        }
    ],
    buttons: [
        { text: '关闭', handler: function(btn) { btn.up('window').close(); } }
    ]
});