Ext.define('XYDYOA.view.material.PurchaseReqDetailTempList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.purchasereqdetailtemplist',
    region: 'south',
    flex: 1,
	layout : 'fit',
	store : 'MPurchaseReqDetail',
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
        				xtype: 'rownumberer'
			        },{
						header : "单号",
						dataIndex : 'req_no',
						width : 120,
						align : 'center'
			        },{
						header : "名称",
						dataIndex : 'name',
						width : 120,
						align : 'center'
			        }, {
						header : "规格型号",
						dataIndex : 'spec',
						width : 150,
						align : 'center'
					}, {
						header : "数量",
						dataIndex : 'amount',
						width : 60,
						align : 'center',
			            renderer : function(value) {
					        	   return '<span style = "color : red; font-weight : bold;font-size:15px;">'+value+'</sapn>';
						}
					},{
						header : "单位",
						dataIndex : 'unit',
						width : 30,
						align : 'center'
					},{
						header : "供应商",
						dataIndex : 'agency_name',
						width : 200,
						align : 'center'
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
						header : "部门审核",
						dataIndex : 'dept_confirm_flag',
						width : 80,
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
						header : "申请人",
						dataIndex : 'req_emp_name',
						width : 80,
						align : 'center'
					},{
						header : "申请时间",
						dataIndex : 'req_time',
						width : 150,
						align : 'center'
					},{
						header : "主键",
						dataIndex : 'req_id',
						width : 30,
						align : 'center'
					}];
        this.callParent(arguments);
	}
});
