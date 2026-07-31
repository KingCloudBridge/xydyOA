/**
 * 药盒发货单详细项store
 * @author Pumbaa
 * @2015年12月23日11:24:01
 */
Ext.define('XYDYOA.store.YhCassetteShipDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.YhCassetteShipDetail',
    autoLoad: true,
	proxy : {
		type : 'ajax',
		url : 'cassette/getYhCassetteShipDetailListAction.action',
		method : 'POST',
		reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
	}
});