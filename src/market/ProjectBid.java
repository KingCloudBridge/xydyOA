package market;

import java.util.Date;


public class ProjectBid implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	//编号
	private String serial_no;
	private String bid_emp;
	private String bid_emp_name;
	private String area;
	private String pre_link;
	private String pro_name;
	private String agecy;
	private String quantity;
	private String pre_amount;
	private Date buy_start;
	private Date buy_end;
	private Date start_time;
	private String param_prefer;
	private Date submit_date;
	private String hit_link;
	private String hit_company;
	private String brand;
	private String total_price;
	private String hit_quantity;
	private String price;
	private String model;
	private String explanation;
	private String discard;
	private Date finish_date;
	private byte[] hit_notify_attachment;
	private String file_name;
	public String getSerial_no()
	{
		return serial_no;
	}
	public void setSerial_no(String serialNo)
	{
		serial_no = serialNo;
	}
	public String getBid_emp()
	{
		return bid_emp;
	}
	public void setBid_emp(String bidEmp)
	{
		bid_emp = bidEmp;
	}
	
	public String getBid_emp_name()
	{
		return bid_emp_name;
	}
	public void setBid_emp_name(String bidEmpName)
	{
		bid_emp_name = bidEmpName;
	}
	public String getArea()
	{
		return area;
	}
	public void setArea(String area)
	{
		this.area = area;
	}
	public String getPre_link()
	{
		return pre_link;
	}
	public void setPre_link(String preLink)
	{
		pre_link = preLink;
	}
	public String getPro_name()
	{
		return pro_name;
	}
	public void setPro_name(String proName)
	{
		pro_name = proName;
	}
	public String getAgecy()
	{
		return agecy;
	}
	public void setAgecy(String agecy)
	{
		this.agecy = agecy;
	}
	public String getQuantity()
	{
		return quantity;
	}
	public void setQuantity(String quantity)
	{
		this.quantity = quantity;
	}
	public String getPre_amount()
	{
		return pre_amount;
	}
	public void setPre_amount(String preAmount)
	{
		pre_amount = preAmount;
	}
	public Date getBuy_start()
	{
		return buy_start;
	}
	public void setBuy_start(Date buyStart)
	{
		buy_start = buyStart;
	}
	public Date getBuy_end()
	{
		return buy_end;
	}
	public void setBuy_end(Date buyEnd)
	{
		buy_end = buyEnd;
	}
	public Date getStart_time()
	{
		return start_time;
	}
	public void setStart_time(Date startTime)
	{
		start_time = startTime;
	}
	public String getParam_prefer()
	{
		return param_prefer;
	}
	public void setParam_prefer(String paramPrefer)
	{
		param_prefer = paramPrefer;
	}
	public Date getSubmit_date()
	{
		return submit_date;
	}
	public void setSubmit_date(Date submitDate)
	{
		submit_date = submitDate;
	}
	public String getHit_link()
	{
		return hit_link;
	}
	public void setHit_link(String hitLink)
	{
		hit_link = hitLink;
	}
	public String getHit_company()
	{
		return hit_company;
	}
	public void setHit_company(String hitCompany)
	{
		hit_company = hitCompany;
	}
	public String getBrand()
	{
		return brand;
	}
	public void setBrand(String brand)
	{
		this.brand = brand;
	}
	public String getTotal_price()
	{
		return total_price;
	}
	public void setTotal_price(String totalPrice)
	{
		total_price = totalPrice;
	}
	public String getHit_quantity()
	{
		return hit_quantity;
	}
	public void setHit_quantity(String hitQuantity)
	{
		hit_quantity = hitQuantity;
	}
	public String getPrice()
	{
		return price;
	}
	public void setPrice(String price)
	{
		this.price = price;
	}
	public String getModel()
	{
		return model;
	}
	public void setModel(String model)
	{
		this.model = model;
	}
	public String getExplanation()
	{
		return explanation;
	}
	public void setExplanation(String explanation)
	{
		this.explanation = explanation;
	}
	public String getDiscard()
	{
		return discard;
	}
	public void setDiscard(String discard)
	{
		this.discard = discard;
	}
	public Date getFinish_date()
	{
		return finish_date;
	}
	public void setFinish_date(Date finishDate)
	{
		finish_date = finishDate;
	}
	public byte[] getHit_notify_attachment()
	{
		return hit_notify_attachment;
	}
	public void setHit_notify_attachment(byte[] hitNotifyAttachment)
	{
		hit_notify_attachment = hitNotifyAttachment;
	}
	public String getFile_name()
	{
		return file_name;
	}
	public void setFile_name(String fileName)
	{
		file_name = fileName;
	}
	
	
}
