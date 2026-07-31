Ext.define('XYDYOA.view.material.StockList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.stocklist',
	region : 'center',
	layout : 'fit',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'MStock',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[{
						xtype : 'button',
						text : '新增库存',
						action : 'addStock'
					},{
						xtype : 'button',
						text : '修改库存',
						action : 'updateStock'
					},{
						xtype : 'button',
						text : '删除库存',
						action : 'delStock'
					}]
			 },{
				xtype: 'form',
				frame : true,
				layout: {
				        type: 'table',
				        columns: 8
				    },
				defaults : {width : 200,labelWidth : 80,labelAlign : 'right'},
				items:[{
						xtype: 'datefield',
						name:'startDate',
						fieldLabel: '开始日期',
						format:'Y-m-d'
				  	  },{
						xtype: 'datefield',
						name:'endDate',
						fieldLabel: '结束日期',
						format:'Y-m-d'
				  	  },{
						xtype: 'button', 
						text: '查询',
						action: 'refresh',
						width : 60
					  }]
			 }]
		}],
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'MStock',
	        displayInfo: true
    }],
    features: [{ftype:'grouping'}],
    initComponent: function() {
		 this.columns = [{
						header : "名称",
						dataIndex : 'name',
						align : 'center'
					},{
						header : "内部名称",
						dataIndex : 'alias',
						align : 'center'
					},{
						header : "规格",
						dataIndex : 'spec',
						align : 'center'
					},{
						header : "数量",
						dataIndex : 'amount',
						align : 'center'
					},{
						header : "单位",
						dataIndex : 'unit',
						align : 'center'
					},{
						header : "最后代理商",
						dataIndex : 'agency_name',
						align : 'center'
					},{
						header : "备注",
						dataIndex : 'memo',
						align : 'center'
					}];
        this.callParent(arguments);
    }
});
