/**
 * YhCassetteAssembleCollectDetail
 * @author Bridge
 * 2016-9-8
 */
Ext.define('XYDYOA.store.YhCassetteAssembleCollectDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteAssembleCollectDetail',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'cassette/getCasAsmCollectDetailAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});