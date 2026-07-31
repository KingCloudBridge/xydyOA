Ext.define('XYDYOA.store.YhManufactureData',{
	extend: 'Ext.data.Store',
	autoLoad: true,
	filterOnload: true,
	model: 'XYDYOA.model.Common',
	proxy: {
		type: 'ajax',
		url: 'dictData/dict_yhmanufacture_data.txt',
		reader: {
			type: 'json',
			root: 'result'
		}
	}
})