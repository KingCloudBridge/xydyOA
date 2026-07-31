Ext.define('XYDYOA.view.financial.TicketList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.ticketlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'Ticket',
	tbar: [{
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
					name : 'dept_code_ref',
					fieldLabel : '所属部门',
					hiddenName : 'dept_code',
					store : Ext.create('XYDYOA.store.DeptData'),
					labelWidth : 55
				},{
					xtype : 'selector',
					name : 'name_code_ref',
					fieldLabel : '姓名',
					hiddenName : 'code',
					store : Ext.create('XYDYOA.store.EmployeeData'),
					labelWidth : 55
				},{
					xtype : 'button',
					text : '查询',
					action : 'query'
				},{
					xtype : 'button',
					text : '导出Excel',
					action : 'exportt'
				}]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'Ticket',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
			header : "订票人",
			dataIndex : 'emp_name',
			align : 'center',
			width:100
		},{
			header : "期望时间",
			dataIndex : 'expect_time',
			align : 'center',
			width:180
		},{
			header : "申请时间",
			dataIndex : 'occ_time',
			align : 'center',
			width:180
		},{
			header : "出发地",
			dataIndex : 'start_place',
			align : 'center',
			width:80
		},{
			header : "目的地",
			dataIndex : 'end_place',
			align : 'center',
			width:80
		},{
			header : "航班号",
			dataIndex : 'flight',
			align : 'center',
			width:100
		},{
			header : "价格",
			dataIndex : 'price',
			align : 'center',
			width:80
		},{
			header : "一级审核人",
			dataIndex : 'comfirm_emp',
			align : 'center',
			width:100
		},{
			header : "二级审核人",
			dataIndex : 'approve_emp',
			align : 'center',
			width:100
		},{
			header : "手机号",
			dataIndex : 'mobile',
			align : 'center',
			width:120
		},{
			header : "申请原因",
			dataIndex : 'purpose',
			align : 'center',
			width:200
		},{
			header : "备注",
			dataIndex : 'memo',
			align : 'center',
			width:200
		}];
        this.callParent(arguments);
    }
});
