/**
 * 入库明细添加弹窗（单个零件添加）
 */
Ext.define('XYDYOA.view.product.CPStockVoucherDetailInAdd', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpstockvoucherdetailinadd',
    width: 700,
    height: 450,
    modal: true,
    layout: 'fit',
    title: '添加入库零件',

    items: [{
        xtype: 'form',
        itemId: 'detailForm',
        frame: true,
        layout: 'column',
        defaults: {
            labelWidth: 80,
            margin: '5 10',
            width: 280
        },
        items: [{
            xtype: 'combobox',
            name: 'part_id',
            fieldLabel: '选择零件',
            width: 560,
            colspan: 2,
            store: Ext.create('XYDYOA.store.CPPart'),
            valueField: 'part_id',
            displayField: 'part_name',
            queryMode: 'remote',
            minChars: 1,
            editable: true,
            forceSelection: true,
            listeners: {
                select: function(combo, records) {
                    if (!records || records.length === 0) return;
                    var record = records[0];
                    var form = combo.up('form');
                    var partId = record.get('part_id');
                    
                    form.down('[name=part_code]').setValue(record.get('part_code'));
                    form.down('[name=part_name]').setValue(record.get('part_name'));
                    form.down('[name=part_spec]').setValue(record.get('part_spec'));
                    form.down('[name=unit]').setValue(record.get('unit'));
                }
            }
        }, {
            xtype: 'textfield',
            name: 'part_code',
            fieldLabel: '零件编码',
            readOnly: true
        }, {
            xtype: 'textfield',
            name: 'part_name',
            fieldLabel: '零件名称',
            readOnly: true
        }, {
            xtype: 'textfield',
            name: 'part_spec',
            fieldLabel: '规格',
            readOnly: true
        }, {
            xtype: 'textfield',
            name: 'unit',
            fieldLabel: '单位',
            readOnly: true
        }, {
            xtype: 'numberfield',
            name: 'acct_qty',
            fieldLabel: '入库数量',
            allowBlank: false,
            minValue: 0.01,
            decimalPrecision: 2,
            value: 1
        }, {
            xtype: 'textfield',
            name: 'batch_no',
            fieldLabel: '批次号',
            hidden: true
        }, {
            xtype: 'combobox',
            name: 'warehouse',
            fieldLabel: '仓库',
            store: Ext.create('Ext.data.Store', {
                fields: ['value', 'text'],
                data: [
                    { value: '公司本部', text: '公司本部' },
                    { value: '燕郊工厂', text: '燕郊工厂' }
                ]
            }),
            valueField: 'value',
            displayField: 'text',
            editable: false,
            queryMode: 'local',
            allowBlank: false
        }, {
            xtype: 'combobox',
            name: 'supplier_id',
            fieldLabel: '供应商',
            store: Ext.create('XYDYOA.store.CPSupplier'),
            valueField: 'supplier_id',
            displayField: 'supplier_name',
            editable: false,
            listeners: {
                select: function(combo, records) {
                    if (!records || records.length === 0) return;
                    var rec = records[0];
                    combo.up('form').findField('supplier_name').setValue(rec.get('supplier_name'));
                }
            },
            hidden: true
        }, {
            xtype: 'textfield',
            name: 'supplier_name',
            fieldLabel: '供应商名称',
            readOnly: true,
            hidden: true
        }, {
            xtype: 'textarea',
            name: 'remark',
            fieldLabel: '备注',
            width: 560,
            height: 50,
            colspan: 2
        }, {
            name: 'item_id',
            hidden: true
        }, {
            name: 'voucher_id',
            hidden: true
        }]
    }],
    buttons: [{
        text: '确定',
        action: 'saveDetailItemIn'
    }, {
        text: '取消',
        handler: function(btn) {
            btn.up('window').close();
        }
    }]
});