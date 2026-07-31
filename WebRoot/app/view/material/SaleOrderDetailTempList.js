Ext.define('XYDYOA.view.material.SaleOrderDetailTempList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.saleorderdetailtemplist',
    region: 'south',
    width:1200,
    flex: 1,
	layout : 'fit',
//	store : 'MSaleOrderDetail',
	store : Ext.create('XYDYOA.store.MSaleOrderDetail'),
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "名称",
							dataIndex : 'alias',
							width : 120,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 150,
							align : 'center'
						}, {
							header : "数量",
							dataIndex : 'amount',
							width : 60,
							align : 'center',
				            renderer : function(value) {return '<span style = "color : green; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
						},{
							header : "单位",
							dataIndex : 'unit',
							width : 30,
							align : 'center'
						},{
							header : "价格",
							dataIndex : 'price',
							width : 100,
							align : 'center',
							renderer : function(value) {return '<span style = "color : blue; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
						},{
							header : "金额",
							dataIndex : 'money',
							width : 100,
							align : 'center',
							renderer : function(value) {return '<span style = "color : red; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
						}];
        this.callParent(arguments);
	}
});
