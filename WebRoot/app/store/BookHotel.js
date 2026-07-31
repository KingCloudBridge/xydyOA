/**
 * YhCassetteVoucherOutStore
 * @author Bridge
 * @2016年1月5日10:08:49
 */
Ext.define('XYDYOA.store.BookHotel', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.BookHotel',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'financial/getBookHotelListAction',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	} 
});