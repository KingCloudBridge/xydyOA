/**
 * 出库明细添加弹窗（单个零件添加）
 */
Ext.define('XYDYOA.view.product.CPStockVoucherDetailOutAdd', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpstockvoucherdetailoutadd',
    width: 700,
    height: 480,
    modal: true,
    layout: 'fit',
    title: '添加出库零件',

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
                    
                    // 查询当前库存
                    Ext.Ajax.request({
                        url: 'product/getPartStockAction.action',
                        method: 'POST',
                        params: {
                            jsonString: Ext.encode({
                                part_id: partId
                            })
                        },
                        success: function(response) {
                            var data = Ext.decode(response.responseText);
                            if (data.success) {
                                var currentStock = data.currentStock || 0;
                                form.down('[name=current_stock]').setValue(currentStock);
                                // 检查数量
                                var qtyField = form.down('[name=acct_qty]');
                                var qty = qtyField.getValue() || 0;
                                checkStock(form, currentStock, qty);
                            } else {
                                form.down('[name=current_stock]').setValue(0);
                            }
                        },
                        failure: function() {
                            form.down('[name=current_stock]').setValue(0);
                        }
                    });
                }
            }
        }, {
            xtype: 'textfield',
            name: 'part_code',
            fieldLabel: '零件图号',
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
            name: 'current_stock',
            fieldLabel: '当前库存',
            readOnly: true,
            value: 0,
            allowDecimals: false
        }, {
            xtype: 'numberfield',
            name: 'acct_qty',
            fieldLabel: '出库数量',
            allowBlank: false,
            minValue: 1,
            allowDecimals: false,
            value: 1,
            listeners: {
                change: function(field) {
                    var form = field.up('form');
                    var currentStock = form.down('[name=current_stock]').getValue() || 0;
                    var qty = field.getValue() || 0;
                    checkStock(form, currentStock, qty);
                }
            }
        }, {
            xtype: 'textfield',
            name: 'sn_code',
            fieldLabel: '产品序列号',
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
            xtype: 'textfield',
            hidden: true
        }, {
            name: 'voucher_id',
            xtype: 'textfield',
            hidden: true
        }]
    }],
    buttons: [{
        text: '确定',
        action: 'saveDetailItemOut',
        itemId: 'confirmBtn'
    }, {
        text: '取消',
        handler: function(btn) {
            btn.up('window').close();
        }
    }]
});

// 检查库存函数
function checkStock(form, currentStock, qty) {
    var stockField = form.down('[name=current_stock]');
    var confirmBtn = form.up('window').down('#confirmBtn');
    
    if (qty > currentStock) {
        stockField.setFieldStyle('background-color: #FFE0E0; color: red; font-weight: bold;');
        stockField.setValue(currentStock + ' (库存不足!)');
        confirmBtn.setDisabled(true);
    } else if (qty <= 0) {
        stockField.setFieldStyle('background-color: #FFF3CD; color: #856404;');
        confirmBtn.setDisabled(true);
    } else {
        stockField.setFieldStyle('background-color: #E0FFE0; color: green; font-weight: bold;');
        stockField.setValue(currentStock + ' (充足)');
        confirmBtn.setDisabled(false);
    }
}