Ext.define('XYDYOA.store.CPPurchaseApplyDetail', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPPurchaseApplyDetail',
    autoLoad: false,
    proxy : {
        type : 'ajax',
        url : 'product/getCPPurchaseApplyDetailListAction.action',
        method : 'POST',
        reader : {
            type : 'json',
            root : 'result',
            totalProperty : 'totalProperty'
        }
    } 
});