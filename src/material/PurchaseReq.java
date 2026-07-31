package material;

import java.util.Date;

public class PurchaseReq implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer req_id;
	private String req_no;
	
	private String req_emp;
	private String req_emp_name;
	private Date req_time;
	
	private String is_save;
	
	private String dept_confirm_flag;
	private String dept_emp;
	private String dept_emp_name;
	private Date dept_time;
	
	private String business_confirm_flag;
	private String business_emp;
	private String business_emp_name;
	private Date business_time;
	private String memo;
	
	public Integer getReq_id()
	{
		return req_id;
	}
	public void setReq_id(Integer reqId)
	{
		req_id = reqId;
	}
	public String getReq_no()
	{
		return req_no;
	}
	public void setReq_no(String reqNo)
	{
		req_no = reqNo;
	}
	public String getReq_emp()
	{
		return req_emp;
	}
	public void setReq_emp(String reqEmp)
	{
		req_emp = reqEmp;
	}
	public String getReq_emp_name()
	{
		return req_emp_name;
	}
	public void setReq_emp_name(String reqEmpName)
	{
		req_emp_name = reqEmpName;
	}
	public Date getReq_time()
	{
		return req_time;
	}
	public void setReq_time(Date reqTime)
	{
		req_time = reqTime;
	}
	
	public String getIs_save()
	{
		return is_save;
	}
	public void setIs_save(String isSave)
	{
		is_save = isSave;
	}
	public String getDept_confirm_flag()
	{
		return dept_confirm_flag;
	}
	public void setDept_confirm_flag(String deptConfirmFlag)
	{
		dept_confirm_flag = deptConfirmFlag;
	}
	public String getDept_emp()
	{
		return dept_emp;
	}
	public void setDept_emp(String deptEmp)
	{
		dept_emp = deptEmp;
	}
	public String getDept_emp_name()
	{
		return dept_emp_name;
	}
	public void setDept_emp_name(String deptEmpName)
	{
		dept_emp_name = deptEmpName;
	}
	public Date getDept_time()
	{
		return dept_time;
	}
	public void setDept_time(Date deptTime)
	{
		dept_time = deptTime;
	}
	
	public String getBusiness_confirm_flag()
	{
		return business_confirm_flag;
	}
	public void setBusiness_confirm_flag(String businessConfirmFlag)
	{
		business_confirm_flag = businessConfirmFlag;
	}
	public String getBusiness_emp()
	{
		return business_emp;
	}
	public void setBusiness_emp(String businessEmp)
	{
		business_emp = businessEmp;
	}
	public String getBusiness_emp_name()
	{
		return business_emp_name;
	}
	public void setBusiness_emp_name(String businessEmpName)
	{
		business_emp_name = businessEmpName;
	}
	public Date getBusiness_time()
	{
		return business_time;
	}
	public void setBusiness_time(Date businessTime)
	{
		business_time = businessTime;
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
