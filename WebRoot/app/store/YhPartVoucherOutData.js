Ext.define('XYDYOA.store.YhPartVoucherOutData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    filterOnLoad:true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_part_voucher_out_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});