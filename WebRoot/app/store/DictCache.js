Ext.define('XYDYOA.store.DictCache', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.DictCache',
    autoLoad: true,
	pageSize : XYDYOA.tinyCfg.pageSize,
	proxy: {
		type: 'ajax',
		url: 'zd/listDictBean.action',
		reader: {
					type: 'json',
					root: 'result'
				}
	}  
});