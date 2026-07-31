Ext.define('XYDYOA.store.CPStockAcctFlow', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPStockAcctFlow',
    autoLoad: false,
    pageSize: XYDYOA.tinyCfg.pageSize,
    proxy: {
        type: 'ajax',
        url: 'product/getCPStockAcctFlowListAction.action',
        method: 'POST',
        params: { start: 0, limit: XYDYOA.tinyCfg.pageSize },
        reader: {
            type: 'array',
            root: 'result',
            totalProperty: 'totalProperty'
        }
    }
});