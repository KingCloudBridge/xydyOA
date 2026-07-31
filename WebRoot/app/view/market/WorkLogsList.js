Ext.define('XYDYOA.view.market.WorkLogsList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.worklogslist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'WorkLogs',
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
							text: '修改日志',
							action: 'update'
						  },{
							xtype: 'button', 
							text: '删除日志',
							action: 'del'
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
							xtype: 'hiddenfield',
							name:'mcode',
							value:Ext.util.Cookies.get('empSn')
					  	  }]
				 }]
			}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'WorkLogs',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "员工名称",
						width : 100,
						align : 'center',
						dataIndex : 'name'
					}, {
						header : "客户信息",
						align : 'center',
						width : 300,
						dataIndex : 'agency_name'
					}, {
						header : "联系人姓名",
						align : 'center',
						width : 70,
						dataIndex : 'cont_name'
					}, {
						header : "联系人电话",
						align : 'center',
						width : 100,
						dataIndex : 'cont_phone'
					}, {
						header : "日志主题",
						align : 'center',
						width : 220,
						dataIndex : 'log_title'
					}, {
						header : "日志内容",
						align : 'left',
						width : 340,
						dataIndex : 'log_content'
					}, {
						header : "记录时间",
						align : 'center',
						width : 160,
						dataIndex : 'create_time'
					}];
        this.callParent(arguments);
    }
});
