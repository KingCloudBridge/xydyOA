Ext.define('XYDYOA.model.CPDeviceOrderDetail', {
    extend: 'Ext.data.Model',
    fields: [
        'item_id',
        'order_id',
        'part_id',
        'part_code',
        'part_name',
        'part_spec',
        'unit',
        'out_qty',
        'remark'
    ]
});