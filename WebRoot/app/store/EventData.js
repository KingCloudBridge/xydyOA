/**
 * 事件字典文件store
 * @author Pumbaa
 * @2015-6-16 16:55:56
 */
Ext.define('XYDYOA.store.EventData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Common',
    autoLoad: true,
    proxy : {
		type : 'ajax',
		url : 'dictData/dict_event_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});