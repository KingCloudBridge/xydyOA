Ext.define('XYDYOA.view.product.DictCPSupplierEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcpsupplieredit',
    width: 680,
    height: 520,
    modal: true,
    layout: 'fit',
    title: '供应商信息编辑',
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
            { name: 'supplier_code', fieldLabel: '供应商编码', allowBlank: false },
            { name: 'supplier_name', fieldLabel: '供应商名称', allowBlank: false },
            { name: 'contact', fieldLabel: '联系人' },
            { name: 'phone', fieldLabel: '联系电话' },
            {
                name: 'supply_type',
                fieldLabel: '供应类型',
                xtype: 'combobox',
                store: [['1','线下'],['2','线上']],
                editable: false,
                forceSelection: true
            },
            { name: 'address', fieldLabel: '地址' },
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
            { name: 'supplier_id', hidden: true }
        ]
    }],
    buttons: [
        { text: '保存', action: 'save' },
        { text: '取消', handler: function(btn) { btn.up('window').close(); } }
    ]
});