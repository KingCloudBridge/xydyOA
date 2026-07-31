Ext.define('XYDYOA.model.CPDeviceOrder', {
    extend: 'Ext.data.Model',
    fields: [
        'order_id',
        'order_no',
        'product_code',
        'product_name',
        'product_spec',
        'device_sn',
        'order_qty',
        'project_name',
        'dept_name',
        'receiver',
        'receiver_time',
        'order_type',
        'opt_emp',
        'confirm_emp',
        'confirm_date',
        'confirm_flag',
        'remark',
        'create_time',
        'update_time'
    ]
});