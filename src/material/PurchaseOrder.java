package material;

import java.util.Date;

public class PurchaseOrder implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer order_id;
	private String order_no;
	private String is_inland;
	private String agency_code;
	private String agency_name;
	private String order_emp;
	private String order_emp_name;
	private Date   order_time;
	private String finish_flag;
	private Integer req_id;
	private String file_name;
	private String memo;
	public Integer getOrder_id()
	{
		return order_id;
	}
	public void setOrder_id(Integer orderId)
	{
		order_id = orderId;
	}
	public String getOrder_no()
	{
		return order_no;
	}
	public void setOrder_no(String orderNo)
	{
		order_no = orderNo;
	}
	public String getIs_inland()
	{
		return is_inland;
	}
	public void setIs_inland(String isInland)
	{
		is_inland = isInland;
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
	public String getOrder_emp()
	{
		return order_emp;
	}
	public void setOrder_emp(String orderEmp)
	{
		order_emp = orderEmp;
	}
	public String getOrder_emp_name()
	{
		return order_emp_name;
	}
	public void setOrder_emp_name(String orderEmpName)
	{
		order_emp_name = orderEmpName;
	}
	public Date getOrder_time()
	{
		return order_time;
	}
	public void setOrder_time(Date orderTime)
	{
		order_time = orderTime;
	}
	public String getFinish_flag()
	{
		return finish_flag;
	}
	public void setFinish_flag(String finishFlag)
	{
		finish_flag = finishFlag;
	}
	public Integer getReq_id()
	{
		return req_id;
	}
	public void setReq_id(Integer reqId)
	{
		req_id = reqId;
	}
	public String getFile_name()
	{
		return file_name;
	}
	public void setFile_name(String fileName)
	{
		file_name = fileName;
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
