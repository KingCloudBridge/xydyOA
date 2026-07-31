package material;

import java.util.Date;

public class InStock implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer in_id;
	private String in_no;
	private String agency_code;
	private String agency_name;
	private Date occur_time;
	private String is_save;
	private String in_emp;
	private String in_emp_name;
	private String notify_emp;
	private String notify_emp_name;
	private String stock_admin;
	private String stock_admin_name;
	private Integer order_id;
	private String memo;
	public Integer getIn_id()
	{
		return in_id;
	}
	public void setIn_id(Integer inId)
	{
		in_id = inId;
	}
	public String getIn_no()
	{
		return in_no;
	}
	public void setIn_no(String inNo)
	{
		in_no = inNo;
	}
	public String getAgency_code()
	{
		return agency_code;
	}
	public void setAgency_code(String agencyCode)
	{
		agency_code = agencyCode;
	}
	public String getAgency_name()
	{
		return agency_name;
	}
	public void setAgency_name(String agencyName)
	{
		agency_name = agencyName;
	}
	public Date getOccur_time()
	{
		return occur_time;
	}
	public void setOccur_time(Date occurTime)
	{
		occur_time = occurTime;
	}
	public String getIs_save()
	{
		return is_save;
	}
	public void setIs_save(String isSave)
	{
		is_save = isSave;
	}
	public String getIn_emp()
	{
		return in_emp;
	}
	public void setIn_emp(String inEmp)
	{
		in_emp = inEmp;
	}
	public String getIn_emp_name()
	{
		return in_emp_name;
	}
	public void setIn_emp_name(String inEmpName)
	{
		in_emp_name = inEmpName;
	}
	public String getNotify_emp()
	{
		return notify_emp;
	}
	public void setNotify_emp(String notifyEmp)
	{
		notify_emp = notifyEmp;
	}
	public String getNotify_emp_name()
	{
		return notify_emp_name;
	}
	public void setNotify_emp_name(String notifyEmpName)
	{
		notify_emp_name = notifyEmpName;
	}
	public String getStock_admin()
	{
		return stock_admin;
	}
	public void setStock_admin(String stockAdmin)
	{
		stock_admin = stockAdmin;
	}
	public String getStock_admin_name()
	{
		return stock_admin_name;
	}
	public void setStock_admin_name(String stockAdminName)
	{
		stock_admin_name = stockAdminName;
	}
	
	public Integer getOrder_id()
	{
		return order_id;
	}
	public void setOrder_id(Integer orderId)
	{
		order_id = orderId;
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
