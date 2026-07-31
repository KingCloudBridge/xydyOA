/**
 * 根据医院获取出库单ID列表store
 * @author Pumbaa
 * @2016-1-18 11:03:39
 */
Ext.define('XYDYOA.store.CboVoucherIdListByAgencyId', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Common',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'cassette/getVoucherIdListByAgencyIdAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});