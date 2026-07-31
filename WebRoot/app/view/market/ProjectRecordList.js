/**
 *项目进度明细视图
 * @author Pumbaa
 * @2015-6-16 14:23:44
 */
Ext.define('XYDYOA.view.market.ProjectRecordList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.projectrecordlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'ProjectRecord',
	tbar: [{
		xtype : 'selector',
		name : 'prj_name',
		hiddenName : 'prj_code',
		fieldLabel : '请先选择项目',
		labelWidth: 80,
		store : Ext.create('XYDYOA.store.ProjectData'),
		value : ''
	},{
		xtype : 'button',
		text : '刷新页面',
		action : 'refresh'
	}, {
		xtype : 'button',
		text : '添加进度明细',
		action : 'addProjectRecord'
	}, {
		xtype : 'button',
		text : '修改进度明细',
		action : 'updateProjectRecord'
	}, {
		xtype : 'button',
		text : '删除进度明细',
		action : 'delProjectRecord'
//	}, {
//		xtype : 'button',
//		text : '发送消息',
//		action : 'showSchedule'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'ProjectRecord',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
        	header : "流水号",
			dataIndex : 'record_id',
			align : 'center',
			flex : 1
		}, {
			header : "项目代码",
			dataIndex : 'prj_code',
			align : 'center',
			flex : 1
		}, {
			header : "项目名称",
			dataIndex : 'prj_code_ref',
			align : 'center',
			flex : 1
		}, {
			header : "记录的时间",
			dataIndex : 'record_time',
			align : 'center',
			flex : 1.5
		}, {
			header : "记录人",
			dataIndex : 'record_emp_ref',
			align : 'center',
			flex : 2
//		}, {
//			header : "记录内容",
//			dataIndex : 'record_content',
//			align : 'center',
//			flex : 2
//		}, {
//			header : "记录来源",
//			dataIndex : 'record_source',
//			align : 'center',
//			flex : 1.5
		}, {
			header : "事件类型",
			dataIndex : 'event_type_ref',
			align : 'center',
			flex : 1.5
//		}, {
//			header : "事件时间",
//			dataIndex : 'event_time',
//			align : 'center',
//			flex : 1.5,
//			xtype : 'datecolumn',
//			format : 'Y/m/d'
//		}, {
//			header : "事件描述",
//			dataIndex : 'event_desc',
//			align : 'center',
//			flex : 2
//		}, {
//			header : "参与人员",
//			dataIndex : 'group_member_info',
//			align : 'center',
//			flex : 2
//		}, {
//			header : "任务id",
//			dataIndex : 'task_id',
//			align : 'center',
//			flex : 1
//		}, {
//			header : "状态",
//			dataIndex : 'status',
//			align : 'center',
//			flex : 1,
//			renderer : function(value) {
//				switch (value) {
//				case '0':
//					return "作废";
//				case '1':
//					return "有效";
//				default:
//					return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
//				}
//			}
		},{
			header : '消息状态',
			dataIndex : 'message_status',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '0':
					return "未发送";
				case '1':
					return "已发送";
				case '2':
					return "停止发送";
				default:
					return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
				}
			}
		}];
        this.callParent(arguments);
    }
});
