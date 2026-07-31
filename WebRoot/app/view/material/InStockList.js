Ext.define('XYDYOA.view.material.InStockList',{
    extend: 'Ext.grid.Panel',
    alias : 'widget.instocklist',
    region: 'center',
	layout : 'fit',
	flex: 3,
	frame : true,
	store : 'MInStock',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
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
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			        	header : "入库单号",
						dataIndex : 'in_no',
						width : 200,
						align : 'center'
					   },{
			        	header : "供应商",
						dataIndex : 'agency_name',
						align : 'center'
					   },{
			        	header : "填写人",
						dataIndex : 'in_emp_name',
						align : 'center'
					   },{
			        	header : "入库时间",
						dataIndex : 'occur_time',
						width : 150,
						align : 'center'
					   },{
			        	header : "主键",
						dataIndex : 'in_id',
						align : 'center'
					   }];
        this.callParent(arguments);
    }
});
