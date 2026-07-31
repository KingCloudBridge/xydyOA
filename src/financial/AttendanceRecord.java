/***
 * 表attendance_record实体类
 */
package financial;


public class AttendanceRecord implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	

	private int					id;
	private String				emp_code;
	private Double				late;
	private Double				other;
	private Double				casual;
	private Double				non_holiday;
	private Double				year_now;
	
	private Double				year_last;
	
	private Double				year_trip_last;
	private Double				trip_day_now;
	private Double				day_by_trip;
	private Double				rest_day_now;
	private Double				new_year;
	private Double				spring;
	private Double				tomb;
	private Double				labor;
	private Double				dragon;
	private Double				autumn;
	private Double				national_day;
	private Double				end_year;
	
	private Double				jan;
	private Double				feb;
	private Double				mar;
	private Double				apr;
	
	private Double				may;
	private Double				jun;
	private Double				jul;
	private Double				aug;
	
	private Double				sep;
	private Double				oct;
	private Double				nov;
	private Double				dec;
	
	public int getId()
	{
		return id;
	}
	
	public void setId(int id)
	{
		this.id = id;
	}
	
	public String getEmp_code()
	{
		return emp_code;
	}
	
	public void setEmp_code(String empCode)
	{
		emp_code = empCode;
	}
	
	public Double getLate()
	{
		return late;
	}
	
	public void setLate(Double late)
	{
		this.late = late;
	}
	
	public Double getOther()
	{
		return other;
	}
	
	public void setOther(Double other)
	{
		this.other = other;
	}
	
	public Double getCasual()
	{
		return casual;
	}
	
	public void setCasual(Double casual)
	{
		this.casual = casual;
	}
	
	public Double getNon_holiday()
	{
		return non_holiday;
	}
	
	public void setNon_holiday(Double nonHoliday)
	{
		non_holiday = nonHoliday;
	}
	
	public Double getYear_now()
	{
		return year_now;
	}
	
	public void setYear_now(Double yearNow)
	{
		year_now = yearNow;
	}
	
	public Double getYear_last()
	{
		return year_last;
	}

	public void setYear_last(Double yearLast)
	{
		year_last = yearLast;
	}

	public Double getYear_trip_last()
	{
		return year_trip_last;
	}
	
	public void setYear_trip_last(Double yearTripLast)
	{
		year_trip_last = yearTripLast;
	}
	
	public Double getTrip_day_now()
	{
		return trip_day_now;
	}
	
	public void setTrip_day_now(Double tripDayNow)
	{
		trip_day_now = tripDayNow;
	}
	
	public Double getDay_by_trip()
	{
		return day_by_trip;
	}
	
	public void setDay_by_trip(Double dayByTrip)
	{
		day_by_trip = dayByTrip;
	}
	
	public Double getRest_day_now()
	{
		return rest_day_now;
	}
	
	public void setRest_day_now(Double restDayNow)
	{
		rest_day_now = restDayNow;
	}
	
	public Double getNew_year()
	{
		return new_year;
	}
	
	public void setNew_year(Double newYear)
	{
		new_year = newYear;
	}
	
	public Double getSpring()
	{
		return spring;
	}
	
	public void setSpring(Double spring)
	{
		this.spring = spring;
	}
	
	public Double getTomb()
	{
		return tomb;
	}
	
	public void setTomb(Double tomb)
	{
		this.tomb = tomb;
	}
	
	public Double getLabor()
	{
		return labor;
	}
	
	public void setLabor(Double labor)
	{
		this.labor = labor;
	}
	
	public Double getDragon()
	{
		return dragon;
	}
	
	public void setDragon(Double dragon)
	{
		this.dragon = dragon;
	}
	
	public Double getAutumn()
	{
		return autumn;
	}
	
	public void setAutumn(Double autumn)
	{
		this.autumn = autumn;
	}
	
	public Double getNational_day()
	{
		return national_day;
	}
	
	public void setNational_day(Double nationalDay)
	{
		national_day = nationalDay;
	}
	
	public Double getEnd_year()
	{
		return end_year;
	}
	
	public void setEnd_year(Double endYear)
	{
		end_year = endYear;
	}
	
	public Double getJan()
	{
		return jan;
	}
	
	public void setJan(Double jan)
	{
		this.jan = jan;
	}
	
	public Double getFeb()
	{
		return feb;
	}
	
	public void setFeb(Double feb)
	{
		this.feb = feb;
	}
	
	public Double getMar()
	{
		return mar;
	}
	
	public void setMar(Double mar)
	{
		this.mar = mar;
	}
	
	public Double getApr()
	{
		return apr;
	}
	
	public void setApr(Double apr)
	{
		this.apr = apr;
	}
	
	public Double getMay()
	{
		return may;
	}
	
	public void setMay(Double may)
	{
		this.may = may;
	}
	
	public Double getJun()
	{
		return jun;
	}
	
	public void setJun(Double jun)
	{
		this.jun = jun;
	}
	
	public Double getJul()
	{
		return jul;
	}
	
	public void setJul(Double jul)
	{
		this.jul = jul;
	}
	
	public Double getAug()
	{
		return aug;
	}
	
	public void setAug(Double aug)
	{
		this.aug = aug;
	}
	
	public Double getSep()
	{
		return sep;
	}
	
	public void setSep(Double sep)
	{
		this.sep = sep;
	}
	
	public Double getOct()
	{
		return oct;
	}
	
	public void setOct(Double oct)
	{
		this.oct = oct;
	}
	
	public Double getNov()
	{
		return nov;
	}
	
	public void setNov(Double nov)
	{
		this.nov = nov;
	}
	
	public Double getDec()
	{
		return dec;
	}
	
	public void setDec(Double dec)
	{
		this.dec = dec;
	}

	

	
}
