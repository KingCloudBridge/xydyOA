Ext.define('XYDYOA.view.material.ShipReqDetailTempList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.shipreqdetailtemplist',
    region: 'south',
    flex: 1,
	layout : 'fit',
	frame : true,
//	store : 'MShipReqDetail',
	store : Ext.create('XYDYOA.store.MShipReqDetail'),
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
    this.columns = [{
						xtype: 'rownumberer'
				    },{
						header : "名称",
						dataIndex : 'alias',
						width : 150,
						align : 'center'
				    },{
						header : "规格型号",
						dataIndex : 'spec',
						width : 150,
						align : 'center'
				    },{
						header : "批号",
						dataIndex : 'lot_no',
						width : 100,
						align : 'center'
				    },{
						header : "订单数量",
						width : 80,
						dataIndex : 'order_amount',
						align : 'center'
			        },{
						header : "发货数量",
						width : 80,
						dataIndex : 'amount',
						align : 'center',
						renderer : function(value) {return '<span style = "color : green; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
				    },{
						header : "单位",
						dataIndex : 'unit',
						width : 40,
						align : 'center'
				    },{
						header : "单价",
						dataIndex : 'price',
						align : 'center'
				    },{
						header : "金额",
						dataIndex : 'money',
						align : 'center'
				    }];
        this.callParent(arguments);
	}
});
