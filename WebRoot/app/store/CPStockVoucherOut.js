Ext.define('XYDYOA.store.CPStockVoucherOut', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPStockVoucherOut',
    autoLoad: false,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPStockVoucherOutListAction.action',
        method : 'POST',
        params : {start : 0, limit : XYDYOA.tinyCfg.pageSize},
        reader : {
            type : 'array',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    } 
});