package material;

import java.math.BigDecimal;
import java.util.Date;

public class Invoice implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer sorder_id;
	private String invoice_no;
	private String agency_code;
	private String agency_name;
	private String invoice_emp;
	private String invoice_emp_name;
	private Date invoice_time;
	private Date occur_time;
	private BigDecimal money;
	
	private String memo;

	public Integer getSorder_id()
	{
		return sorder_id;
	}

	public void setSorder_id(Integer sorderId)
	{
		sorder_id = sorderId;
	}

	public String getInvoice_no()
	{
		return invoice_no;
	}

	public void setInvoice_no(String invoiceNo)
	{
		invoice_no = invoiceNo;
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

	public String getInvoice_emp()
	{
		return invoice_emp;
	}

	public void setInvoice_emp(String invoiceEmp)
	{
		invoice_emp = invoiceEmp;
	}

	public String getInvoice_emp_name()
	{
		return invoice_emp_name;
	}

	public void setInvoice_emp_name(String invoiceEmpName)
	{
		invoice_emp_name = invoiceEmpName;
	}

	public Date getInvoice_time()
	{
		return invoice_time;
	}

	public void setInvoice_time(Date invoiceTime)
	{
		invoice_time = invoiceTime;
	}

	public Date getOccur_time()
	{
		return occur_time;
	}

	public void setOccur_time(Date occurTime)
	{
		occur_time = occurTime;
	}

	public BigDecimal getMoney()
	{
		return money;
	}

	public void setMoney(BigDecimal money)
	{
		this.money = money;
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
