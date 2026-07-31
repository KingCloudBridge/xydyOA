package material;

import java.math.BigDecimal;
import java.util.Date;

public class ShipReq implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer ship_id;
	private String ship_no;
	private String agency_code;
	private String agency_name;
	private String final_agency;
	private String address;
	private String relationship;
	private String tel;
	private String ship_emp;
	private String ship_emp_name;
	private Date   occur_time;//生成单子时间
	private Date   ship_time;//真正发货时间
	private String is_save;
	private BigDecimal total_money;
	private String attachment;
	private String receipt_file;
	private Integer sorder_id;
	private String feed_back;
	private String feed_flag;
	private String express_flag;
	private String message_content;
	private String memo;
	public Integer getShip_id()
	{
		return ship_id;
	}
	public void setShip_id(Integer shipId)
	{
		ship_id = shipId;
	}
	public String getShip_no()
	{
		return ship_no;
	}
	public void setShip_no(String shipNo)
	{
		ship_no = shipNo;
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
	public String getShip_emp()
	{
		return ship_emp;
	}
	public void setShip_emp(String shipEmp)
	{
		ship_emp = shipEmp;
	}
	public String getShip_emp_name()
	{
		return ship_emp_name;
	}
	public void setShip_emp_name(String shipEmpName)
	{
		ship_emp_name = shipEmpName;
	}
	public Date getOccur_time()
	{
		return occur_time;
	}
	public void setOccur_time(Date occurTime)
	{
		occur_time = occurTime;
	}
	
	public Date getShip_time()
	{
		return ship_time;
	}
	public void setShip_time(Date shipTime)
	{
		ship_time = shipTime;
	}
	public String getIs_save()
	{
		return is_save;
	}
	public void setIs_save(String isSave)
	{
		is_save = isSave;
	}
	
	public BigDecimal getTotal_money()
	{
		return total_money;
	}
	public void setTotal_money(BigDecimal totalMoney)
	{
		total_money = totalMoney;
	}
	public String getAttachment()
	{
		return attachment;
	}
	public void setAttachment(String attachment)
	{
		this.attachment = attachment;
	}
	public String getReceipt_file()
	{
		return receipt_file;
	}
	public void setReceipt_file(String receiptFile)
	{
		receipt_file = receiptFile;
	}
	public Integer getSorder_id()
	{
		return sorder_id;
	}
	public void setSorder_id(Integer sorderId)
	{
		sorder_id = sorderId;
	}
	public String getFeed_back()
	{
		return feed_back;
	}
	public void setFeed_back(String feedBack)
	{
		feed_back = feedBack;
	}
	public String getFeed_flag()
	{
		return feed_flag;
	}
	public void setFeed_flag(String feedFlag)
	{
		feed_flag = feedFlag;
	}
	public String getExpress_flag()
	{
		return express_flag;
	}
	public void setExpress_flag(String expressFlag)
	{
		express_flag = expressFlag;
	}
	public String getMessage_content()
	{
		return message_content;
	}
	public void setMessage_content(String messageContent)
	{
		message_content = messageContent;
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
