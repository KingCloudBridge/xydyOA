Ext.define('XYDYOA.model.CPPurchaseApply', {
    extend: 'Ext.data.Model',
    fields: [
        'apply_id',
        'apply_no',
        'project_name',
        'project_model',   // 新增
        'project_qty',     // 新增
        'contract_type',
        'pay_type',
        'apply_emp_id',
        'apply_emp_name',
        'apply_date',
        'approve_emp_id',
        'approve_emp_name',
        'approve_time',
        'pay_emp_id',
        'pay_emp_name',
        'pay_time',
        'apply_status',
        'attachment_url',
        'remark',
        'create_time',
        'update_time'
    ]
});