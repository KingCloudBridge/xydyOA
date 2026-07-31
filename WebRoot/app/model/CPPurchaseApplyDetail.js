Ext.define('XYDYOA.model.CPPurchaseApplyDetail', {
    extend: 'Ext.data.Model',
    idProperty:'detail_id',
    fields: [
        'detail_id',
        'apply_id',
        'part_id',
        'part_name',
        'part_spec',
        'part_model',
        'unit',
        'qty',
        'unit_price',
        'total_price',
        'supplier_id',
        'supplier_name',
        'supplier_contact',
        'purchase_link',
        'remark',
        'create_time',
        'update_time'
    ]
});