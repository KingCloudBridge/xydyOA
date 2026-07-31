Ext.define('XYDYOA.view.approve.GetTask', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.gettask',
	region : 'center',
	width : 750,
	columnLines : true,
	height : 380,
	frame : true,
	store : 'GetTask',
	tbar: [{
		xtype: 'button', 
		text: '刷新页面',
		action: 'refresh'
	  }],
	initComponent : function() {
		this.columns = [{
			header : "任务ID",
			align : 'center',
			width : 100,
			dataIndex : 'id',
			hidden:true
		},
		{
			header : "名称",
			align : 'center',
			width : 100,
			dataIndex : 'name',
			hidden:true
		},
		{
			header : "委派人",
			align : 'center',
			width : 100,
			dataIndex : 'assignee',
			hidden:true
		},
		{
			header : "action",
			align : 'center',
			width : 100,
			dataIndex : 'form',
			hidden:true
		},
		{
			header : "eventData",
			align : 'center',
			width : 100,
			dataIndex : 'eventData',
			hidden:true
		},
		{
//			header : "流程ID",
//			align : 'center',
//			width : 100,
//			dataIndex : 'executionId'
//		},
//		{
			xtype : 'datecolumn',
			header : "申请时间",
			align : 'left',
			dataIndex : 'createTime',
			format:'Y-m-d H:i:s',
			flex : 1
		},
		{
			header : "待办事项",
			align : 'left',
			dataIndex : 'description',
			flex : 1
		},
		{
			header : "申请人",
			align : 'left',
			dataIndex : 'owner',
			flex : 1
		}
		/*,
		{
			xtype : 'templatecolumn',
			itemId : 'approval',
			text : '办理',
			align : 'center',
			tpl : '<a style="color:blue;font-weight:bolder;cursor:pointer">办理</a>'
		}*/ ];
		this.callParent(arguments);
	}
});