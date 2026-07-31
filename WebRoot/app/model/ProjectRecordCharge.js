/**
 * 项目进度明细费用model
 * 
 * @author Pumbaa
 * @2015-6-17 17:28:22
 */
Ext.define('XYDYOA.model.ProjectRecordCharge', {
	extend : "Ext.data.Model",
	fields : [ 'record_id', 'charge_id', 'amount_type', 'amount',
			'amount_desc', 'create_time' ]
});