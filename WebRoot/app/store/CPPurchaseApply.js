Ext.define('XYDYOA.store.CPPurchaseApply', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPPurchaseApply',
    autoLoad: false,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPPurchaseApplyListAction.action',
        method : 'POST',
        params : {start : 0, limit : XYDYOA.tinyCfg.pageSize},
        reader : {
            type : 'array',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    } 
});