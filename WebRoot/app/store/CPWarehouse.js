Ext.define('XYDYOA.store.CPWarehouse', {
    extend: 'Ext.data.Store',
    alias: 'store.cpwarehouse',  // ✅ 注意别名格式
    fields: ['value', 'text'],
    data: [
        { value: '公司本部', text: '公司本部' },
        { value: '燕郊工厂', text: '燕郊工厂' }
    ],
    autoLoad: true
});