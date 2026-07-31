Ext.define('XYDYOA.view.material.SaleOrderList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.saleorderlist',
    region: 'center',
    width:1200,
	layout : 'fit',
	flex: 5,
//	store : 'MSaleOrder',
	store : Ext.create('XYDYOA.store.MSaleOrder',{storeId:'saleOrderStore'}),
	selModel: { selType:'checkboxmodel' },
	bbar : [{
        xtype: 'pagingtoolbar',
        store: 'saleOrderStore',
        displayInfo: true
	}],
	tbar:[{
		xtype: 'panel',
		items:[{
				xtype: 'form',
				layout: {
				        type: 'table',
				        columns: 8
				    },
				defaults : {width : 200,labelWidth : 70},
				items:[{
						xtype: 'datefield',
						name:'startDate',
						width : 180,
						fieldLabel: '开始日期',
						format:'Y-m-d'
				  	  },{
						xtype: 'datefield',
						name:'endDate',
						width : 180,
						fieldLabel: '结束日期',
						format:'Y-m-d'
				  	  },{
						 xtype : 'textfield',
						 name : 'agencyName',
						 fieldLabel : '请选择买方',
						 width : 300,
					  },{
						xtype: "combo",
						name:'invoiceFlag',
					    fieldLabel: "开票方式",
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"1","name":"未完结"},
		                        {"value":"2","name":"已完结"},
		                        {"value":"3","name":"全部"}
		                        ]
		                	}),
                        displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
					},{
						xtype: 'button', 
						text: '查询',
						action: 'querySaleOrder',
						width : 60
					  }]
			 	},{ 
			 		xtype: 'button',
			 		action: 'popResponseInvoiceWin',
			 		text: '录入发票' 
			 	},{ 
			 		xtype: 'button',
			 		action: 'cancle',
			 		text: '撤销订单' 
			 	},{ 
			 		xtype: 'button',
			 		action: 'saveRemit',
			 		text: '回款录入' 
			 	}]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
						header : "买方",
						dataIndex : 'agency_name',
						width : 200,
						align : 'center'
					 },{
						header : "最终用户",
						dataIndex : 'final_agency',
						width : 200,
						align : 'center'
					 },{
						header : "总金额",
						dataIndex : 'total_money',
						width : 80,
						align : 'center'
					},{
						header : "未开发票金额",
						dataIndex : 'remain_money',
						width : 80,
						align : 'center'
					},{
						header : "回款金额",
						dataIndex : 'remit_money',
						width : 80,
						align : 'center'
					},{
						header : "未回款金额",
						dataIndex : 'un_remit_money',
						width : 80,
						align : 'center'
					},{
						header : "回款备注",
						dataIndex : 'remit_memo',
						width : 200,
						align : 'center'
					},{
						header : "发票类型",
						dataIndex : 'invoice_status',
						width : 80,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000D0; font-weight : bold;font-size:15px;">初始化</sapn>';
							case '1':
								return '<span style = "color : blue; font-weight : bold;font-size:15px;">发票先寄</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">发票随货</sapn>';
							case '3':
								return '<span style = "color : green; font-weight : bold;font-size:15px;">发票后寄</sapn>';
							case '4':
								return '<span style = "color : #ec78ea; font-weight : bold;font-size:15px;">不开发票</sapn>';
							case '5':
								return '<span style = "color : orange; font-weight : bold;font-size:15px;">等待通知</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					},{
						header : "单据确认",
						dataIndex : 'is_save',
						width : 120,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">初始化</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已保存待发货</sapn>';
							case 'T':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">临时单据</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">发货完成</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					},{
						header : "发生时间",
						dataIndex : 'order_time',
						width : 180,
						align : 'center'
					},{
			        	header : "单号",
						dataIndex : 'sorder_no',
						width : 150,
						align : 'center'
					},{
						header : "备注",
						dataIndex : 'memo',
						align : 'center'
					},{
			        	header : "主键",
						dataIndex : 'sorder_id',
						align : 'center'
					}];
        this.callParent(arguments);
    }
});
