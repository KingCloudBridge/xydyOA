Ext.define('XYDYOA.view.medicine.DictCasCatalogList',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.dictcascataloglist',
	region: 'center',
	columnLines: true,
//	height: 380,
//	width : 200,
	frame: true,
	collapsible : true,
	store: 'DictCasCatalog',
	selModel: {selType: 'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictCasCatalog',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
//			header: '按字典分类名分类',
			align: 'left',
			dataIndex: 'catalog',
			width:148
		}];
		this.callParent(arguments);
	}
})