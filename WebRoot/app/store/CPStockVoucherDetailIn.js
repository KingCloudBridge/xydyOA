Ext.define('XYDYOA.store.CPStockVoucherDetailIn', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPStockVoucherDetailIn',
    storeId: 'CPStockVoucherDetailIn', // 新增这一行，用于 Ext.getStore() 全局获取
    autoLoad: false,
    pageSize: XYDYOA.tinyCfg.pageSize,
    proxy: {
        type: 'ajax',
        url: 'product/getCPStockVoucherDetailInListAction.action',
        method: 'POST',
        params: { start: 0, limit: XYDYOA.tinyCfg.pageSize },
        reader: {
            type: 'array',
            root: 'result',
            totalProperty: 'totalProperty'
        }
    }
});