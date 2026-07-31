Ext.define('XYDYOA.view.cassette.FeeCasList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.feecaslist',
	region : 'center',
	columnLines : true,
	frame : true,
	store : 'FeeCas',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[{
						xtype : 'button',
						text : '查询',
						action : 'query'
					},{
						xtype : 'button',
						text : '开票管理',
						action : 'kaipiao'
					},{
						xtype : 'button',
						text : '开票撤销',
						action : 'cancleBill'
					},{
						xtype : 'button',
						text : '回款确认',
						action : 'remit'
					},{
						xtype : 'button',
						text : '回款撤销',
						action : 'cancleRemit'
					},{
						xtype : 'button',
						text : '导出Excel',
						action : 'exportt'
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
					xtype : 'datefield',
					name : 'startDate',
					fieldLabel : '开始日期',
					format : 'Y-m-d',
					editable:false,
					width : 200
				},{
					xtype : 'datefield',
					name : 'endDate',
					fieldLabel : '截止日期',
					format : 'Y-m-d',
					editable:false,
					width : 200
				},{
					xtype : 'selector',
					name : 'hosp_code_ref',
					fieldLabel : '医院',
					hiddenName : 'hosp_code',
					store : Ext.create('XYDYOA.store.AgencyData'),
					width : 300
				},{
					xtype: "combo",
				    fieldLabel: "是否开票",
				    name:'billStatus',
				    displayField: 'name',
		            valueField: 'value',
		            value : '',
		            width : 145,
		            typeAhead:false,
		            editable:false,
				    store: Ext.create('Ext.data.Store', {
		                fields: ['value', 'name'],
		                data: [
		                    {"value":"-1","name":"待处理"},
		                    {"value":"0","name":"已提交"},
		                    {"value":"1","name":"已开票"},
		                    {"value":"A","name":"全部"}
		            	]
		            })
				},{
					xtype: "combo",
				    fieldLabel: "是否回款",
				    name:'remitStatus',
				    displayField: 'name',
		            valueField: 'value',
		            value : '',
		            width : 145,
		            typeAhead:false,
		            editable:false,
				    store: Ext.create('Ext.data.Store', {
		                fields: ['value', 'name'],
		                data: [
		                    {"value":"0","name":"待处理"},
		                    {"value":"1","name":"已确认"},
		                    {"value":"A","name":"全部"}
		            	]
		            })
				}]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
	multiSelect: true, //支持多选
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'FeeCas',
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
	        	header : "订单号",
				dataIndex : 'order_no',
				align : 'center',
				summaryType: 'count',
				summaryRenderer: function(value, summaryData, dataIndex) {
					return Ext.String.format('记录：{0}', value); 
	        	}
			}, {
				header : "医院",
				dataIndex : 'agency_name',
				align : 'center',
				width:200
			}, {
				header : "订单日期",
				dataIndex : 'order_date',
				align : 'center'
			}, {
				header : "药盒ID",
				dataIndex : 'cas_id',
				align : 'center'
			}, {
				header : "药盒价格",
				dataIndex : 'cas_price',
				align : 'center'
			}, {
				header : "商用名",
				dataIndex : 'drug_goodsname',
				align : 'center'
			}, {
				header : "通用名",
				dataIndex : 'drug_name',
				align : 'center'
			}, {
				header : "规格",
				dataIndex : 'drug_spec',
				align : 'center'
			}, {
				header : "厂商",
				dataIndex : 'req_manuf_name',
				align : 'center'
			}, {
				header : "是否开票",
				dataIndex : 'invoice_status',
				align : 'center',
				renderer : function(value) {
					switch (value) {
					case '0':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">已提交</sapn>';
					case '1':
						return '<span style = "color : red; font-weight : bold;font-size:15px;">已开票</sapn>';
					default:
						return '<span style = "color : #808080; font-weight : bold;font-size:15px;">待处理</sapn>';
					}
				}
			}, {
				header : "是否回款",
				dataIndex : 'claim_status',
				align : 'center',
				renderer : function(value) {
					switch (value) {
					case '0':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">已认领</sapn>';
					case '1':
						return '<span style = "color : red; font-weight : bold;font-size:15px;">已确认</sapn>';
					case 'T':
						return '<span style = "color : red; font-weight : bold;font-size:15px;">无回款单号</sapn>';
					default:
						return '<span style = "color : #808080; font-weight : bold;font-size:15px;">待处理</sapn>';
					}
				}
			}, {
				header : "付款人",
				dataIndex : 'payer',
				align : 'center'
			},{
				header : "req_id",
				dataIndex : 'req_id',
				align : 'center'
			}, {
				header : "item_id",
				dataIndex : 'item_id',
				align : 'center'
			}];
		this.callParent(arguments);
	}
})