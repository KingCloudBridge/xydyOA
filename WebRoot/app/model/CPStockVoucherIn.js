Ext.define('XYDYOA.model.CPStockVoucherIn', {
    extend: 'Ext.data.Model',
    fields: [
        'voucher_id',
        'voucher_no',
        'voucher_date',
        'acct_type',
        'order_no',
        'project_name',
        'product_model',      
        'warehouse_location',
        'receiver',
        'receive_time',
        'out_emp',            
        'out_time',           
        'opt_emp',
        'confirm_emp',
        'confirm_date',
        'confirm_flag',
        'remark',
        // ✅ 新增：关联查询的姓名字段
        'opt_emp_name',       // 操作人姓名
        'confirm_emp_name'    // 审核人姓名
    ]
});