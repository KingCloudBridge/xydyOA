/***
 * 表attendance_record实体类
 */
package financial;

public class AttendanceDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private int					id;
	private String				emp_code;
	private int					month;
	private String				late_date;
	private Double				late_cnt;
	private String				late_memo;
	
	private String				over_work_date;
	private Double				over_work_cnt;
	private String				over_work_memo;
	
	private String				night_date;
	private Double				night_cnt;
	private String				night_memo;
	
	private String				other_date;
	private Double				other_cnt;
	private String				other_memo;
	
	private String				casual_date;
	private Double				casual_cnt;
	private String				casual_memo;
	private String				memo;
	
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
	
	public int getMonth()
	{
		return month;
	}
	
	public void setMonth(int month)
	{
		this.month = month;
	}
	
	public String getLate_date()
	{
		return late_date;
	}
	
	public void setLate_date(String lateDate)
	{
		late_date = lateDate;
	}
	
	public Double getLate_cnt()
	{
		return late_cnt;
	}
	
	public void setLate_cnt(Double lateCnt)
	{
		late_cnt = lateCnt;
	}
	
	public String getLate_memo()
	{
		return late_memo;
	}
	
	public void setLate_memo(String lateMemo)
	{
		late_memo = lateMemo;
	}
	
	public String getOver_work_date()
	{
		return over_work_date;
	}
	
	public void setOver_work_date(String overWorkDate)
	{
		over_work_date = overWorkDate;
	}
	
	public Double getOver_work_cnt()
	{
		return over_work_cnt;
	}
	
	public void setOver_work_cnt(Double overWorkCnt)
	{
		over_work_cnt = overWorkCnt;
	}
	
	public String getOver_work_memo()
	{
		return over_work_memo;
	}
	
	public void setOver_work_memo(String overWorkMemo)
	{
		over_work_memo = overWorkMemo;
	}
	
	public String getNight_date()
	{
		return night_date;
	}
	
	public void setNight_date(String nightDate)
	{
		night_date = nightDate;
	}
	
	public Double getNight_cnt()
	{
		return night_cnt;
	}
	
	public void setNight_cnt(Double nightCnt)
	{
		night_cnt = nightCnt;
	}
	
	public String getNight_memo()
	{
		return night_memo;
	}
	
	public void setNight_memo(String nightMemo)
	{
		night_memo = nightMemo;
	}
	
	public String getOther_date()
	{
		return other_date;
	}
	
	public void setOther_date(String otherDate)
	{
		other_date = otherDate;
	}
	
	public Double getOther_cnt()
	{
		return other_cnt;
	}
	
	public void setOther_cnt(Double otherCnt)
	{
		other_cnt = otherCnt;
	}
	
	public String getOther_memo()
	{
		return other_memo;
	}
	
	public void setOther_memo(String otherMemo)
	{
		other_memo = otherMemo;
	}
	
	public String getCasual_date()
	{
		return casual_date;
	}
	
	public void setCasual_date(String casualDate)
	{
		casual_date = casualDate;
	}
	
	public Double getCasual_cnt()
	{
		return casual_cnt;
	}
	
	public void setCasual_cnt(Double casualCnt)
	{
		casual_cnt = casualCnt;
	}
	
	public String getCasual_memo()
	{
		return casual_memo;
	}
	
	public void setCasual_memo(String casualMemo)
	{
		casual_memo = casualMemo;
	}
	
	public String getMemo()
	{
		return memo;
	}
	
	public void setMemo(String memo)
	{
		this.memo = memo;
	}
	
}
