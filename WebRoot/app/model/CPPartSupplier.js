Ext.define('XYDYOA.model.CPPartSupplier', {
    extend: 'Ext.data.Model',
    fields: [
        'ps_id',
        'part_id',
        'supplier_id',
        'supplier_code',
        'supplier_name',
        'purchase_price',
        'purchase_link',
        'supply_type',
        'is_default',
        'status',
        'create_time',
        'remark',
    ]
});