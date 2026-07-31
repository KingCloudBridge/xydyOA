/**
 * YhPartInOutCollectStore
 * @author Bridge
 * 2016-7-28
 */
Ext.define('XYDYOA.store.YhPartInOutCollect', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhPartInOutCollect',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasPartInOutCollectListAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});