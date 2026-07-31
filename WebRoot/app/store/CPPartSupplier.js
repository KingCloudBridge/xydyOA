Ext.define('XYDYOA.store.CPPartSupplier', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPPartSupplier',
    autoLoad: false,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPPartSupplierListAction.action',
        method : 'POST',
        params : {start : 0, limit : XYDYOA.tinyCfg.pageSize},
        reader : {
            type : 'array',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    }
});