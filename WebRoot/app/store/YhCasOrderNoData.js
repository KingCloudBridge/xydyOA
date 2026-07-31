Ext.define('XYDYOA.store.YhCasOrderNoData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_cas_order_info_filter_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});