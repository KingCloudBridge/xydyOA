Ext.define('XYDYOA.view.financial.RemitAcctList', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.remitacctlist',
	region : 'center',
	columnLines : true,
	store : 'RemitAcct',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[{
					xtype: 'button', 
					text: '刷新页面',
					action: 'refresh'
				  },{
					xtype: 'button', 
					text: '剔除无效单据',
					action: 'deleteRemitAcct'
				  },{
					xtype: 'button', 
					text: '导入EXCEL',
					action: 'importData'
				  },{
					xtype: 'button', 
					text: '开始认领',
					action: 'remitClaim'
				  },{
					xtype: 'button', 
					text: '关联销售订单',
					action: 'referenceOrder'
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
						xtype: 'textfield',
						name:'company',
						fieldLabel: '回款公司',
						width : 500
				  	  },{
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
						xtype : 'selector',
						name : 'name_code',
						fieldLabel : '员工',
						hiddenName : 'code',
						store : Ext.create('XYDYOA.store.EmployeeData'),
						labelWidth : 55
				  	  },{
						xtype: "combo",
					    fieldLabel: "状态",
					    labelWidth: 150,
					    name:'status',
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
			                        {"value":"0","name":"待认领"},
			                        {"value":"1","name":"已认领"},
			                        {"value":"A","name":"全部"},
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
							action: 'query',
							width : 60
						  }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
//	multiSelect: true, //支持多选
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'RemitAcct',
	        displayInfo: true
    }],
    features: [{
		id: 'summary',
        ftype: 'summary',        
        showSummaryRow:true  //默认 不显示
    }],
	initComponent : function() {
		this.columns = 
			[{
				header : "回款公司",
				dataIndex : 'remit_company',
				width : 300,
				align : 'center',
				summaryType: 'count',
				summaryRenderer: function(value, summaryData, dataIndex) {
					return Ext.String.format('记录：{0}', value); 
	        	}
			},{
				header : "入账金额",
				dataIndex : 'in_amount',
				width : 200,
				align : 'center',
				summaryType: 'sum',
				summaryRenderer: function(value, summaryData, dataIndex) {
					return Ext.String.format('合计：{0}', value); 
	        	}
			},{
				header : "余额",
				dataIndex : 'balance',
				width : 100,
				align : 'center'
			},{
				header : "摘要",
				dataIndex : 'remark',
				width : 200,
				align : 'center'
			},{
				header : "状态",
				dataIndex : 'status',
				width : 80,
				align : 'center',
				renderer : function(value) {
					switch (value) {
					case '0':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">待认领</sapn>';
					case '1':
						return '<span style = "color : red; font-weight : bold;font-size:15px;">已认领</sapn>';
					case '2':
						return '<span style = "color : blue; font-weight : bold;font-size:15px;">部分认领</sapn>';
					default:
						return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
					}
				}
			},{
				header : "交易时间",
				dataIndex : 'pay_time',
				width : 150,
				align : 'center'
			},{
				header : "回款账户",
				dataIndex : 'remit_acct',
				width : 200,
				align : 'center'
			},{
				header : "序号",
				dataIndex : 'remit_id',
				width : 60,
				hidden:true,
				align : 'center'
			},{
				header : "我的账户",
				dataIndex : 'my_acct',
				width : 200,
				hidden:true,
				align : 'center'
			},{
				header : "出账金额",
				dataIndex : 'out_amount',
				width : 60,
				hidden:true,
				align : 'center'
			}]
		this.callParent(arguments);
	}
})