Ext.define('XYDYOA.model.Attendance',{
	extend: "Ext.data.Model",
	fields: ['emp_name','id','emp_code','late','other','casual','non_holiday',
	         'year_now','year_last','year_trip_last','trip_day_now','day_by_trip','rest_day_now',
	         'new_year','spring','tomb','labor','dragon','autumn','national_day','end_year',
	         'jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']
});