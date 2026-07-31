Ext.define('XYDYOA.view.product.DictCPPartSupplierEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcppartsupplieredit',
    width: 640,
    height: 540,
    modal: true,
    operType: '', // add 新增 / edit 编辑
    title: '供应商关联维护',
    items: [
        {
            xtype: 'form',
            frame: true,
            bodyPadding: 12,
            layout: {
                type: 'table',
                columns: 2,
                tableAttrs: {
                    style: 'width:100%;'
                }
            },
            defaults: {
                labelWidth: 120,
                width: 240,
                height: 28,
                margin: '8 6',
                labelAlign: 'right'
            },
            items: [
                // 隐藏域放最顶部，不占用表格格子
                { name: 'ps_id', xtype: 'hidden' },
                { name: 'part_id', xtype: 'hidden', allowBlank: false },
                {
                    xtype: 'combo',
                    name: 'supplier_id',
                    fieldLabel: '供应商',
                    store: 'CPSupplier',
                    displayField: 'supplier_name',
                    valueField: 'supplier_id',
                    editable: true,
                    typeAhead: true,
                    forceSelection: true,
                    minChars: 1,
                    queryMode: 'local',
                    queryParam: 'supplier_name',
                    allowBlank: false
                },

                // 第二行
                {
                    xtype: 'numberfield',
                    name: 'purchase_price',
                    fieldLabel: '采购单价',
                    decimalPrecision: 2,
                    minValue: 0,
                    allowBlank: false
                },
                {
                    xtype: 'combo',
                    name: 'supply_type',
                    fieldLabel: '供应类型',
                    store: [[1, '线下'], [2, '线上']],
                    editable: false,
                    allowBlank: false
                },

                // 第三行
                {
                    xtype: 'combo',
                    name: 'is_default',
                    fieldLabel: '是否默认供应商',
                    store: [[0, '否'], [1, '是']],
                    editable: false,
                    value: 0
                },
                {
                    xtype: 'combo',
                    name: 'status',
                    fieldLabel: '状态',
                    store: [[0, '禁用'], [1, '启用']],
                    editable: false,
                    value: 1,
                    colspan: 2
                },

                // 【关键】采购链接 放在备注上方，显式xtype，colspan=2通栏
                {
                    xtype: 'textfield',
                    name: 'purchase_link',
                    fieldLabel: '采购链接',
                    colspan: 2,
                    width: 520,
                    height: 28
                },

                // 最后一行 备注
                {
                    xtype: 'textarea',
                    name: 'remark',
                    fieldLabel: '备注',
                    colspan: 2,
                    width: 520,
                    height: 80
                }
            ]
        }
    ],
    buttons: [
        { text: '保存', action: 'savePartSupplier', width: 100 },
        { text: '取消', width: 100, handler: function (btn) { btn.up('dictcppartsupplieredit').close(); } }
    ],
    buttonAlign: 'center'
});