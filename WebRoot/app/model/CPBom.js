Ext.define('XYDYOA.model.CPBom', {
    extend : "Ext.data.Model",
    fields : [
        'bom_id',
        'product_code',
        'product_name',
        'part_id',
        'part_code',
        'part_name',
        'part_spec',
        'need_qty',
        'bom_version',
        'create_time',
        'remark'
    ]
});