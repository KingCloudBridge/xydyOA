Ext.define('XYDYOA.store.Public', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Public',
	data : [{code : '0',name : '否'},{code : '1',name : '是'},{code : 'N',name : '其他'}]
});
