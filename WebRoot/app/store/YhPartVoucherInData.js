Ext.define('XYDYOA.store.YhPartVoucherInData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_part_voucher_in_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});