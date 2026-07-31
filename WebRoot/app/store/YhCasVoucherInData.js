Ext.define('XYDYOA.store.YhCasVoucherInData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_cas_voucher_in_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});