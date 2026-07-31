/**
 * 考勤信息列表视图
 */
Ext.define('XYDYOA.view.financial.AttendanceDetailList', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.attendancedetaillist',
	region : 'south',
	columnLines : true,
	height : 200,
	store : 'AttendanceDetail',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			hidden:true,
			action: 'queryDetail'
		  },{
			xtype: 'button', 
			text: '增加',
			hidden:true,
			action: 'saveDetail'
		  },{
			xtype: 'button', 
			text: '删除',
			hidden:true,
			action: 'deleteDetail'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'AttendanceDetail',
	        displayInfo: true
    }],
    /*plugins:  Ext.create('Ext.grid.plugin.RowEditing',{
	              saveBtnText: '保存', 
	              cancelBtnText: "取消", 
	              clicksToEdit:1   //双击进行修改  1-单击   2-双击    0-可取消双击/单击事件
			}),*/
	features: [{ftype: 'summary'}],
	initComponent : function() {
		this.columns = 
			[{
				header : "姓名",
				dataIndex : 'emp_name',
				width : 80,
				align : 'center'
			},
//				{
//				header : "月份",
//				dataIndex : 'month',
//				width : 40,
//				align : 'center',
//				editor: {xtype:'numberfield',maxValue: 12,minValue: 1}
//			},
				{
				header : "迟到",
				dataIndex : 'late_date',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "分钟",
				dataIndex : 'late_cnt',
				width : 40,
				align : 'center',
				editor: {xtype:'numberfield'}
			},{
				header : "备注",
				dataIndex : 'late_memo',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "加班",
				dataIndex : 'over_work_date',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "天数",
				dataIndex : 'over_work_cnt',
				width : 70,
				align : 'center',
				editor: {xtype:'numberfield'},
				summaryType: 'sum',
				summaryRenderer: function(value, summaryData, dataIndex){return value + '天加班';}
			},{
				header : "备注",
				dataIndex : 'over_work_memo',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "夜班",
				dataIndex : 'night_date',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "天数",
				dataIndex : 'night_cnt',
				width : 70,
				align : 'center',
				editor: {xtype:'numberfield'},
				summaryType: 'sum',
				summaryRenderer: function(value, summaryData, dataIndex){return value + '天夜班';}
			},{
				header : "备注",
				dataIndex : 'night_memo',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "其他假",
				dataIndex : 'other_date',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "天数",
				dataIndex : 'other_cnt',
				width : 70,
				align : 'center',
				editor: {xtype:'numberfield'},
				summaryType: 'sum',
				summaryRenderer: function(value, summaryData, dataIndex){return value + '天其他假';}
			},{
				header : "备注",
				dataIndex : 'other_memo',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "事假",
				dataIndex : 'casual_date',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "天数",
				dataIndex : 'casual_cnt',
				width : 70,
				align : 'center',
				editor: {xtype:'numberfield'},
				summaryType: 'sum',
				summaryRenderer: function(value, summaryData, dataIndex){return value + '天事假';}
			},{
				header : "备注",
				dataIndex : 'casual_memo',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "记录备注",
				dataIndex : 'memo',
				width : 100,
				align : 'center',
				editor: {}
			}]
		this.callParent(arguments);
	}
})