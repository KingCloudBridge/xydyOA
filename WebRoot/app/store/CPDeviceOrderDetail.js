Ext.define('XYDYOA.store.CPDeviceOrderDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPDeviceOrderDetail',
    autoLoad: false,
    pageSize: XYDYOA.tinyCfg.pageSize,
    proxy: {
        type: 'ajax',
        url: 'product/getCPDeviceOrderDetailListAction.action',
        method: 'POST',
        params: { start: 0, limit: XYDYOA.tinyCfg.pageSize },
        reader: {
            type: 'array',
            root: 'result',
            totalProperty: 'totalProperty'
        }
    }
});