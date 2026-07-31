Ext.define('XYDYOA.model.AttendanceDetail',{
	extend: "Ext.data.Model",
	fields: ['emp_name','id','emp_code','month','late_date','late_cnt','late_memo',
	         'over_work_date','over_work_cnt','over_work_memo','night_date','night_cnt',
	         'night_memo','other_date','other_cnt','other_memo','casual_date','casual_cnt','casual_memo','memo']
});