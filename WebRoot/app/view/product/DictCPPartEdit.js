Ext.define('XYDYOA.view.product.DictCPPartEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcppartedit',
    width: 680,
    height: 520,
    modal: true,
    layout: 'fit',
    title: '零件信息编辑',
    items: [{
        xtype: 'form',
        frame: true,
        defaults: {
            xtype: 'textfield',
            labelWidth: 110,
            width: 260,
            margin: '8 5'
        },
        layout: {
            type: 'table',
            columns: 2
        },
        items: [
            { name: 'part_code', fieldLabel: '零件编码', allowBlank: false },
            { name: 'part_name', fieldLabel: '零件名称', allowBlank: false },
            { name: 'part_type', fieldLabel: '零件类型' },
            { name: 'part_spec', fieldLabel: '零件规格' },
            { name: 'unit', fieldLabel: '单位', allowBlank: false },
            // 替换原source_type文本框为下拉选择框
            {
                name: 'source_type',
                fieldLabel: '来源类别',
                xtype: 'combobox',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'text'],
                    data: [
                        { value: 1, text: '标准件' },
                        { value: 2, text: '外购件' },
                        { value: 3, text: '加工件' },
                        { value: 4, text: '待加工外购件' }
                    ]
                }),
                valueField: 'value',
                displayField: 'text',
                editable: false // 禁止手动输入，只能选择
            },

            // 库存类型（是否高值，下拉）
            {
                name: 'stock_type',
                fieldLabel: '库存类型',
                xtype: 'combobox',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'text'],
                    data: [
                        { value: 0, text: '普通件' },
                        { value: 1, text: '高值件' }
                    ]
                }),
                valueField: 'value',
                displayField: 'text',
                editable: false
            },

            // 状态（是否启用，下拉）
            {
                name: 'status',
                fieldLabel: '状态',
                xtype: 'combobox',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'text'],
                    data: [
                        { value: 0, text: '禁用' },
                        { value: 1, text: '启用' }
                    ]
                }),
                valueField: 'value',
                displayField: 'text',
                editable: false
            },

            { name: 'remark', fieldLabel: '备注', colspan: 2, width: 540, xtype: 'textarea', height: 80 },
            { name: 'part_id', hidden: true }
        ]
    }],
    buttons: [
        { text: '保存', action: 'save' },
        { text: '取消', handler: function(btn) { btn.up('window').close(); } }
    ]
});