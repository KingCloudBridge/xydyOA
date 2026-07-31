/**
 * 考勤信息列表视图
 */
Ext.define('XYDYOA.view.financial.AttendanceList', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.attendancelist',
	region : 'center',
	columnLines : true,
	store : 'Attendance',
	tbar: [{
			xtype: 'button', 
			text: '刷新页面',
			action: 'refresh'
		  },{
			xtype: 'button', 
			text: '导入EXCEL',
			action: 'importData'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'Attendance',
	        displayInfo: true
    }],
	initComponent : function() {
		this.columns = 
			[{
				header : "姓名",
				dataIndex : 'emp_name',
				width : 90,
				align : 'center'
			},{
				header : "迟到汇总",
				dataIndex : 'late',
				width : 55,
				align : 'center'
			},{
				header : "其他假汇总",
				dataIndex : 'other',
				width : 65,
				align : 'center'
			},{
				header : "事假汇总",
				dataIndex : 'casual',
				width : 55,
				align : 'center'
			},{
				header : "非节假日汇总",
				dataIndex : 'non_holiday',
				width : 80,
				align : 'center'
			},{
				header : "今年年假",
				dataIndex : 'year_now',
				width : 55,
				align : 'center'
			},{
				header : "去年剩余假",
				dataIndex : 'year_last',
				width : 65,
				align : 'center'
			},{
				header : "去年结余出差",
				dataIndex : 'year_trip_last',
				width : 80,
				align : 'center'
			},{
				header : "今年出差天数",
				dataIndex : 'trip_day_now',
				width : 80,
				align : 'center'
			},{
				header : "出差可获休假",
				dataIndex : 'day_by_trip',
				width : 80,
				align : 'center'
			},{
				header : "今年剩余假",
				dataIndex : 'rest_day_now',
				width : 70,
				align : 'center'
			},{
				header : "元旦加班",
				dataIndex : 'new_year',
				width : 55,
				align : 'center'
			},{
				header : "春节",
				dataIndex : 'spring',
				width : 30,
				align : 'center'
			},{
				header : "清明",
				dataIndex : 'tomb',
				width : 30,
				align : 'center'
			},{
				header : "劳动",
				dataIndex : 'labor',
				width : 30,
				align : 'center'
			},{
				header : "端午",
				dataIndex : 'dragon',
				width : 30,
				align : 'center'
			},{
				header : "中秋",
				dataIndex : 'autumn',
				width : 30,
				align : 'center'
			},{
				header : "国庆",
				dataIndex : 'national_day',
				width : 30,
				align : 'center'
			},{
				header : "年终调整",
				dataIndex : 'end_year',
				width : 60,
				align : 'center'
			},{
				header : "1月",
				dataIndex : 'jan',
				width : 40,
				align : 'center'
			},{
				header : "2月",
				dataIndex : 'feb',
				width : 40,
				align : 'center'
			},{
				header : "3月",
				dataIndex : 'mar',
				width : 40,
				align : 'center'
			},{
				header : "4月",
				dataIndex : 'apr',
				width : 40,
				align : 'center'
			},{
				header : "5月",
				dataIndex : 'may',
				width : 40,
				align : 'center'
			},{
				header : "6月",
				dataIndex : 'jun',
				width : 40,
				align : 'center'
			},{
				header : "7月",
				dataIndex : 'jul',
				width : 40,
				align : 'center'
			},{
				header : "8月",
				dataIndex : 'aug',
				width : 40,
				align : 'center'
			},{
				header : "9月",
				dataIndex : 'sep',
				width : 40,
				align : 'center'
			},{
				header : "10月",
				dataIndex : 'oct',
				width : 40,
				align : 'center'
			},{
				header : "11月",
				dataIndex : 'nov',
				width : 40,
				align : 'center'
			},{
				header : "12月",
				dataIndex : 'dec',
				width : 40,
				align : 'center'
			}]
		this.callParent(arguments);
	}
})