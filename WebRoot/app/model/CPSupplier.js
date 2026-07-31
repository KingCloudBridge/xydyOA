Ext.define('XYDYOA.model.CPSupplier', {
    extend: 'Ext.data.Model',
    fields: [
        { name: 'supplier_id', type: 'int' },
        { name: 'supplier_code', type: 'string' },
        { name: 'supplier_name', type: 'string' },
        { name: 'contact', type: 'string' },
        { name: 'phone', type: 'string' },
        { name: 'supply_type', type: 'string' },
        { name: 'address', type: 'string' },
        { name: 'status', type: 'int' },
        { name: 'create_time', type: 'date' },
        { name: 'remark', type: 'string' }
    ]
});