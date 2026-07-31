/**
 * @author Bridge
 * @2015-9-29 9:37:38
 */
Ext.define('XYDYOA.store.ProjectTrackManage', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.ProjectTrackManage',
//    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy : {
		type : 'ajax',
		url : 'jbpm/getProjectTrackManageAction.action',
		method : 'POST',
		params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});