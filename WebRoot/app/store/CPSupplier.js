// 保留这一份即可，完全和你零件 Store 格式一致
Ext.define('XYDYOA.store.CPSupplier', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.CPSupplier',
    autoLoad: true,
    pageSize : XYDYOA.tinyCfg.pageSize,
    proxy : {
        type : 'ajax',
        url : 'product/getCPSupplierListAction.action',
        method : 'POST',
        params : {start : 0,limit : XYDYOA.tinyCfg.pageSize},
        reader : {type : 'array',root : 'result',totalProperty : 'totalProperty'}
    } 
});