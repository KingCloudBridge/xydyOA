Ext.define('XYDYOA.model.CPStockAcctDetail', {
    extend: 'Ext.data.Model',
    fields: [
        'part_id',
        'part_code',
        'part_name',
        'part_spec',
        'unit',
        'current_qty',
        'last_operate_time'
    ]
});