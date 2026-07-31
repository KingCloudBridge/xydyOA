Ext.define('XYDYOA.view.material.PurchaseOrderList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.purchaseorderlist',
    region: 'center',
	layout : 'fit',
	flex: 3,
	frame : true,
	store : 'MPurchaseOrder',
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
				defaults : {width : 200,labelWidth : 80,labelAlign : 'right',
				    	    style:{marginLeft:'25px',background:'aquamarine'}
				    	   },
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
						xtype: "combo",
					    fieldLabel: "完成状态",
					    vertical: false,
					    name:'finishFlag',
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"0","name":"未完成"},
		                        {"value":"1","name":"部分完成"},
		                        {"value":"2","name":"已完成"}
		                        ]
		                	}),
		                        displayField: 'name',
				                valueField: 'value',
				                labelWidth : 50,
				                typeAhead:false,
				                editable:false 
					    },{
						xtype: 'button', 
						text: '查询',
						action: 'queryPurchaseOrder',
						width : 60
					  },{
						xtype: 'button', 
						text: '上传附件',
						action: 'uploadPurchaseOrderAttachment',
						width : 100
					  },{
						xtype: 'button', 
						text: '下载附件',
						action: 'downLoadPurchaseOrderAttachment',
						width : 100
					  },{
						xtype: 'button', 
						text: '更新订单状态',
						action: 'updatePurchaseOrder',
						width : 100
					  },{
						xtype: 'button', 
						text: '导出采购订单',
						action: 'exportPurchaseOrder',
						width : 100
					  }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			        	header : "采购单号",
						dataIndex : 'order_no',
						width : 150,
						align : 'center'
					},{
						header : "供应商",
						dataIndex : 'agency_name',
						width : 250,
						align : 'center'
					},{
						header : "发生时间",
						dataIndex : 'order_time',
						width : 180,
						align : 'center'
					},{
						header : "当前状态",
						dataIndex : 'finish_flag',
						width : 80,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未完成</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">部分完成</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">完成</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					},{
						header : "备注",
						dataIndex : 'memo',
						align : 'center'
					},{
			        	header : "主键",
						dataIndex : 'order_id',
						align : 'center'
					}];
        this.callParent(arguments);
    }
});
