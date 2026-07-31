Ext.define('XYDYOA.model.CPStockVoucherOut', {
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
        'receiver_name',       // ✅ 新增：收货人/申请人姓名
        'out_emp',            
        'out_time',           
        'out_emp_name',        // ✅ 新增：出库人姓名
        'opt_emp',
        'opt_emp_name',        // ✅ 新增：操作人姓名
        'confirm_emp',
        'confirm_date',
        'confirm_emp_name',    // ✅ 新增：审核人姓名
        'confirm_flag',
        'remark'
    ]
});