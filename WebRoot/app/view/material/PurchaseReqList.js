Ext.define('XYDYOA.view.material.PurchaseReqList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.purchasereqlist',
	region : 'center',
	layout : 'fit',
	flex: 3,
	frame : true,
	store : 'MPurchaseReq',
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
						action: 'queryReq',
						width : 60
					  }]
			 }]
		}],
    initComponent: function() {
        this.columns = [{
			        	header : "申请单号",
						dataIndex : 'req_no',
						width : 200,
						align : 'center'
					},{
						header : "申请人",
						dataIndex : 'req_emp_name',
						align : 'center'
					},{
						header : "部门审核",
						dataIndex : 'dept_confirm_flag',
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未审核</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已审核</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					},{
						header : "单据确认",
						dataIndex : 'is_save',
						width : 100,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未确认</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已确认</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">订单已生成</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					},{
						header : "申请时间",
						dataIndex : 'req_time',
						width : 150,
						align : 'center'
					},{
						header : "备注",
						dataIndex : 'memo',
						width : 200,
						align : 'center'
					},{
			        	header : "主键",
						dataIndex : 'req_id',
						align : 'center'
					}];
        this.callParent(arguments);
    }
});
