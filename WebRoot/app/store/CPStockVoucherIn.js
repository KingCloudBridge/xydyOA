Ext.define('XYDYOA.store.CPStockVoucherIn', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPStockVoucherIn',
    autoLoad: false,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPStockVoucherInListAction.action',
        method : 'POST',
        params : {start : 0, limit : XYDYOA.tinyCfg.pageSize},
        reader : {
            type : 'array',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    } 
});