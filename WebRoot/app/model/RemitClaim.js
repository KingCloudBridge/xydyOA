Ext.define('XYDYOA.model.RemitClaim',{
	extend: "Ext.data.Model",
	fields: ['claim_id','remit_id','payer','claim_amount','agency','claim_code',
	         'claim_emp','claim_time','claim_status','remark']
});