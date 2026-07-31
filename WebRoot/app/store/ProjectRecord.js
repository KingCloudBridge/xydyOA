/**
 * 项目进度记录store
 * @author Pumbaa
 * @2015-6-16 14:23:44
 */
Ext.define('XYDYOA.store.ProjectRecord', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ProjectRecord',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'market/getProjectRecordPageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});