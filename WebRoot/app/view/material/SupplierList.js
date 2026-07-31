Ext.define('XYDYOA.view.material.SupplierList',{
	extend: 'Ext.grid.Panel',
	alias : 'widget.supplierlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'MSupplier',
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'MSupplier',
	        displayInfo: true
    }],
    features: [{ftype:'grouping'}],
    initComponent: function() {
        this.columns = [
//					{
//						header : "名称",
//						width : 180,
//						align : 'center',
//						dataIndex : 'name'
//					},
					{
						header : "内部名称",
						width : 180,
						align : 'center',
						dataIndex : 'alias'
					},{
						header : "规格",
						align : 'center',
						width : 180,
						dataIndex : 'spec'
					}, {
						header : "单位",
						align : 'center',
						width : 60,
						dataIndex : 'unit'
					}];
        this.callParent(arguments);
    }
});
