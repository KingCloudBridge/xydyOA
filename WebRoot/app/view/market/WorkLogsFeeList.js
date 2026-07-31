Ext.define('XYDYOA.view.market.WorkLogsFeeList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.worklogsfeelist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'WorkLogsFee',
	tbar: [{
			xtype: 'panel',
			frame : true,
			items:[{
				   xtype: 'panel',
				   items:[{
							xtype: 'button', 
							text: '费用查询',
							action: 'refresh'
						  }]
				 },{
					xtype: 'form',
					frame : true,
					layout: {
					        type: 'table',
					        columns: 4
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
							xtype: 'combo',
							fieldLabel: '员工名称',
							name:'empCode',
							store: 'DictManagerAuthorityEmp',
						    queryMode: 'remote',
						    displayField: 'emp_name',
						    valueField: 'emp_code',
						    editable : false
					  	  },{
							xtype: "combo",
						    fieldLabel: "类别(本地出差)",
						    vertical: false,
						    name:'type',
						    store: Ext.create('Ext.data.Store', {
			                    fields: ['value', 'name'],
			                    data: [
			                        {"value":"0","name":"本地"},
			                        {"value":"1","name":"出差"},
			                        {"value":"2","name":"全部"}
			                        ]
			                	}),
			                        displayField: 'name',
					                valueField: 'value',
					                labelWidth : 50,
					                typeAhead:false,
					                editable:false 
						    },{
								xtype: "combo",
							    fieldLabel: "类别",
							    vertical: false,
							    name:'feeType',
							    store: Ext.create('Ext.data.Store', {
				                    fields: ['value', 'name'],
				                    data: [
				                        {"value":"0","name":"交通费"},
				                        {"value":"1","name":"招待费"},
				                        {"value":"2","name":"全部"}
				                        ]
				                	}),
				                        displayField: 'name',
						                valueField: 'value',
						                labelWidth : 50,
						                typeAhead:false,
						                editable:false 
							    },{
							xtype: 'hiddenfield',
							name:'mcode',
							value:Ext.util.Cookies.get('empSn')
					  	  }]
				 }]
			}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'WorkLogsFee',
	        displayInfo: true
    }],
    features: [{
        ftype: 'summary'
    }],
    initComponent: function() {
        this.columns = [{
						header : "员工名称",
						width : 100,
						align : 'center',
						dataIndex : 'name'
					}, {
						header : "类型",
						align : 'center',
						width : 100,
						dataIndex : 'fee_type',
						renderer : function(value) {
							if (value === '0204') {
								return "<span style='color:green;font-weight:bold;'>交通费</sapn>";
							}else if(value === '0207'){
								return "<span style='color:pink;font-weight:bold;'>礼品费</sapn>";
							}else if(value === '0206'){
								return "<span style='color:red;font-weight:bold;'>招待费</sapn>";
							}else if(value === '09'){
								return "<span style='color:orange;font-weight:bold;'>其他</sapn>";
							}
							
						}
					}, {
						header : "起点",
						align : 'center',
						width : 200,
						dataIndex : 'start_place'
					}, {
						header : "终点",
						align : 'center',
						width : 200,
						dataIndex : 'end_place'
					}, {
						header : "金额",
						align : 'center',
						width : 100,
						dataIndex : 'fee_amount',
						summaryType: 'sum'
					}, {
						header : "工具",
						align : 'left',
						width : 100,
						dataIndex : 'tools'
					}, {
						header : "记录时间",
						align : 'center',
						width : 160,
						dataIndex : 'create_time'
					}, {
						header : "日志内容",
						align : 'center',
						width : 260,
						dataIndex : 'log_content'
					}, {
						header : "序号",
						align : 'center',
						width : 40,
						dataIndex : 'order_no'
					}];
        this.callParent(arguments);
    }
});
