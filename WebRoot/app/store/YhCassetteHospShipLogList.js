/**
 * 医院发货汇总store
 * @author Pumbaa
 * @2016年3月7日15:57:262
 */
Ext.define('XYDYOA.store.YhCassetteHospShipLogList', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteHospShipLogList',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getYhCassetteHospShipLogPageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
//	filters: [//jap
//	          {
//	              property: 'cas_code',
//	              value   : 'L'
//	          }
//    ]
});