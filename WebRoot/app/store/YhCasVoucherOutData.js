Ext.define('XYDYOA.store.YhCasVoucherOutData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_cas_voucher_out_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	} 
});

