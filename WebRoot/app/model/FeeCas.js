Ext.define('XYDYOA.model.FeeCas', {
	extend : "Ext.data.Model",
	fields : [ 'req_id','item_id','order_no', 'agency_name', 'order_date',
	           'cas_id', 'cas_price','drug_goodsname', 'drug_name','drug_spec', 
	           'req_manuf_name','invoice_status','claim_status','invoice_id',
	           'claim_id','invoice_no','payer','final_user',
	           'company_name','invoice_type','company_address','tax_number',
	           'bank','bank_account','mail_address','invoice_account']
});