Ext.define('XYDYOA.store.CPStockAcctDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPStockAcctDetail',
    autoLoad: true,
    pageSize: XYDYOA.tinyCfg.pageSize,
    proxy: {
        type: 'ajax',
        url: 'product/getCPStockAcctDetailListAction.action',
        method: 'POST',
        params: { start: 0, limit: XYDYOA.tinyCfg.pageSize },
        reader: {
            type: 'array',
            root: 'result',
            totalProperty: 'totalProperty'
        }
    }
});