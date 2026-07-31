/**
 * YhCassetteVoucherOutmodel
 * @author Bridge
 * 2016-01-06
 */
Ext.define('XYDYOA.model.YhCassetteVoucherOut',
{
	extend : "Ext.data.Model",
	fields : [ 'voucher_id', 'voucher_no','cas_code', 'cassette_name', 'acct_type','acct_type_name',
			'store_type','hosp_code','agency_name', 'order_no', 'voucher_date', 'voucher_desc',
			'confirm_flag','detail_qty','whether_pay']
});