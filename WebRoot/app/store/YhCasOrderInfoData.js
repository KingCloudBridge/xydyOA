Ext.define('XYDYOA.store.YhCasOrderInfoData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_cas_order_info_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});