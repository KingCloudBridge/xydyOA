Ext.define('XYDYOA.view.approve.GetHisTask', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.gethistask',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'ApproveGetHisTask',
	region : 'center',
	tbar : [ {
		xtype : 'button',
		text : '刷新页面',
		action : 'refresh'
	} ],
	initComponent : function() {
		this.columns = [ {
			header : "任务描述",
			align : 'left',
			width : 100,
			dataIndex : 'description',
			flex : 1
		}, {
			header : "审批结果",
			align : 'left',
			dataIndex : 'result',
			flex : 1
		}, {
			header : "审批人",
			align : 'left',
			width : 100,
			dataIndex : 'assignee',
			flex : 1
		}, {
			xtype : 'datecolumn',
			header : "流程创建时间",
			align : 'left',
			dataIndex : 'create_time',
			format : 'Y-m-d H:i:s',
			flex : 1
		}, {
			header : "流程id",
			align : 'left',
			width : 100,
			dataIndex : 'execution_id',
			flex : 1
		} ];
		this.callParent(arguments);
	}
});