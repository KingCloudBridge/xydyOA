Ext.define('XYDYOA.model.MSaleOrder', {
	extend : "Ext.data.Model",
	fields : [ 'sorder_id','sorder_no','agency_code','agency_name','final_agency','address','relationship','tel',
	           'order_emp','order_emp_name','order_time','is_save',
	           'finish_flag','total_money','remain_money','remit_id','remit_money','un_remit_money','remit_memo',
	           'bill_type','bill_type_name','invoice_status','invoice_name','invoice_info','invoice_money','content_detail','memo']
});