/**
 * YhCassetteVoucherInmodel
 * @author Bridge
 * 2015-12-23
 */
Ext.define('XYDYOA.model.YhCassetteVoucherIn',
{
	extend : "Ext.data.Model",
	fields : [ 'voucher_id', 'voucher_no','cas_code', 'cassette_name', 'acct_type','store_type','acct_type_name',
			'hosp_code','agency_name', 'asm_id','asm_no','order_no', 'voucher_date', 'voucher_desc',
			'confirm_flag','whether_pay']
});