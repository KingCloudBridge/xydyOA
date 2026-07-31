Ext.define('XYDYOA.store.CPPart', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPPart',
    autoLoad: true,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPPartListAction.action',
        method : 'POST',
        params : {start : 0, limit : XYDYOA.tinyCfg.pageSize},
        reader : {
            type : 'array',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    } 
});