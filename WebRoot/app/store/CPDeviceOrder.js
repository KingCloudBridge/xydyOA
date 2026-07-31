Ext.define('XYDYOA.store.CPDeviceOrder', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPDeviceOrder',
    autoLoad: false,
    pageSize: XYDYOA.tinyCfg.pageSize,
    proxy: {
        type: 'ajax',
        url: 'product/getCPDeviceOrderListAction.action',
        method: 'POST',
        params: { start: 0, limit: XYDYOA.tinyCfg.pageSize },
        reader: {
            type: 'array',
            root: 'result',
            totalProperty: 'totalProperty'
        }
    }
});