package material;

import java.math.BigDecimal;
import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;
@JsonIgnoreProperties(ignoreUnknown=true)
public class SaleOrder implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer sorder_id;
	private String sorder_no;
	private String agency_code;
	private String agency_name;
	private Integer serial_id;//只是一个标识 不实际存储
	private String final_agency;
	private String address;
	private String relationship;
	private String tel;
	private String order_emp;
	private String order_emp_name;
	private Date   order_time;
	private String is_save;
	private String finish_flag;
	private BigDecimal total_money;
	private BigDecimal remain_money;
	private Integer remit_id;
	private BigDecimal remit_money;
	private BigDecimal un_remit_money;
	private String remit_memo;
	private String bill_type;
	private String bill_type_name;
	private String invoice_status;
	private String invoice_name;
	private String invoice_info;
	private BigDecimal invoice_money;
	private String content_detail;
	private String memo;
	public Integer getSorder_id()
	{
		return sorder_id;
	}
	public void setSorder_id(Integer sorderId)
	{
		sorder_id = sorderId;
	}
	public String getSorder_no()
	{
		return sorder_no;
	}
	public void setSorder_no(String sorderNo)
	{
		sorder_no = sorderNo;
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
	public Integer getSerial_id()
	{
		return serial_id;
	}
	public void setSerial_id(Integer serialId)
	{
		serial_id = serialId;
	}
	public String getFinal_agency()
	{
		return final_agency;
	}
	public void setFinal_agency(String finalAgency)
	{
		final_agency = finalAgency;
	}
	public String getAddress()
	{
		return address;
	}
	public void setAddress(String address)
	{
		this.address = address;
	}
	public String getRelationship()
	{
		return relationship;
	}
	public void setRelationship(String relationship)
	{
		this.relationship = relationship;
	}
	public String getTel()
	{
		return tel;
	}
	public void setTel(String tel)
	{
		this.tel = tel;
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
	public String getIs_save()
	{
		return is_save;
	}
	public void setIs_save(String isSave)
	{
		is_save = isSave;
	}
	public String getFinish_flag()
	{
		return finish_flag;
	}
	public void setFinish_flag(String finishFlag)
	{
		finish_flag = finishFlag;
	}
	public BigDecimal getTotal_money()
	{
		return total_money;
	}
	public void setTotal_money(BigDecimal totalMoney)
	{
		total_money = totalMoney;
	}
	public BigDecimal getRemain_money()
	{
		return remain_money;
	}
	public void setRemain_money(BigDecimal remainMoney)
	{
		remain_money = remainMoney;
	}
	
	public Integer getRemit_id()
	{
		return remit_id;
	}
	public void setRemit_id(Integer remitId)
	{
		remit_id = remitId;
	}
	public BigDecimal getRemit_money()
	{
		return remit_money;
	}
	public void setRemit_money(BigDecimal remitMoney)
	{
		remit_money = remitMoney;
	}
	public BigDecimal getUn_remit_money()
	{
		return un_remit_money;
	}
	public void setUn_remit_money(BigDecimal unRemitMoney)
	{
		un_remit_money = unRemitMoney;
	}
	
	public String getRemit_memo()
	{
		return remit_memo;
	}
	public void setRemit_memo(String remitMemo)
	{
		remit_memo = remitMemo;
	}
	public String getBill_type()
	{
		return bill_type;
	}
	public void setBill_type(String billType)
	{
		bill_type = billType;
	}
	public String getBill_type_name()
	{
		return bill_type_name;
	}
	public void setBill_type_name(String billTypeName)
	{
		bill_type_name = billTypeName;
	}
	public String getInvoice_status()
	{
		return invoice_status;
	}
	public void setInvoice_status(String invoiceStatus)
	{
		invoice_status = invoiceStatus;
	}
	public String getInvoice_name()
	{
		return invoice_name;
	}
	public void setInvoice_name(String invoiceName)
	{
		invoice_name = invoiceName;
	}
	public String getInvoice_info()
	{
		return invoice_info;
	}
	public void setInvoice_info(String invoiceInfo)
	{
		invoice_info = invoiceInfo;
	}
	public BigDecimal getInvoice_money()
	{
		return invoice_money;
	}
	public void setInvoice_money(BigDecimal invoiceMoney)
	{
		invoice_money = invoiceMoney;
	}
	
	public String getContent_detail()
	{
		return content_detail;
	}
	public void setContent_detail(String contentDetail)
	{
		content_detail = contentDetail;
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
