/**
 * 项目进度明细费用store
 * @author Pumbaa
 * @2015-6-17 17:28:22
 */
Ext.define('XYDYOA.store.ProjectRecordCharge', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ProjectRecordCharge',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'market/getProjectRecordChargeListAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result'}
	} 
});