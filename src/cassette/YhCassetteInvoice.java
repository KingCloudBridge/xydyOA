/***
 * 表attendance_record实体类
 */
package cassette;

import java.util.Date;


public class YhCassetteInvoice implements java.io.Serializable {
	private static final long serialVersionUID = 1L;

	private Integer invoice_id;
	private String invoice_no;
	private Date invoice_time;
	
	private String order_no;
	private String payer;
	private String final_user;
	private String company_name;
	private String invoice_type;
	private Double invoice_account;
	private String company_address;
	private String tax_number;
	private String bank_account;
	private String bank;
	private String mail_address;
	private Date create_time;
	
	private String invoice_status;
	private String notice_status;
	
	//借助ids  数据库不包含该字段
	private String ids;
	
	
	public String getIds()
	{
		return ids;
	}
	public void setIds(String ids)
	{
		this.ids = ids;
	}
	public Integer getInvoice_id()
	{
		return invoice_id;
	}
	public void setInvoice_id(Integer invoiceId)
	{
		invoice_id = invoiceId;
	}
	
	
	public String getInvoice_no()
	{
		return invoice_no;
	}
	public void setInvoice_no(String invoiceNo)
	{
		invoice_no = invoiceNo;
	}
	public Date getInvoice_time()
	{
		return invoice_time;
	}
	public void setInvoice_time(Date invoiceTime)
	{
		invoice_time = invoiceTime;
	}
	public String getOrder_no()
	{
		return order_no;
	}
	public void setOrder_no(String orderNo)
	{
		order_no = orderNo;
	}
	public String getPayer()
	{
		return payer;
	}
	public void setPayer(String payer)
	{
		this.payer = payer;
	}
	public String getFinal_user()
	{
		return final_user;
	}
	public void setFinal_user(String finalUser)
	{
		final_user = finalUser;
	}
	public String getCompany_name()
	{
		return company_name;
	}
	public void setCompany_name(String companyName)
	{
		company_name = companyName;
	}
	public String getInvoice_type()
	{
		return invoice_type;
	}
	public void setInvoice_type(String invoiceType)
	{
		invoice_type = invoiceType;
	}
	public Double getInvoice_account()
	{
		return invoice_account;
	}
	public void setInvoice_account(Double invoiceAccount)
	{
		invoice_account = invoiceAccount;
	}
	public String getCompany_address()
	{
		return company_address;
	}
	public void setCompany_address(String companyAddress)
	{
		company_address = companyAddress;
	}
	public String getTax_number()
	{
		return tax_number;
	}
	public void setTax_number(String taxNumber)
	{
		tax_number = taxNumber;
	}
	public String getBank_account()
	{
		return bank_account;
	}
	public void setBank_account(String bankAccount)
	{
		bank_account = bankAccount;
	}
	public String getBank()
	{
		return bank;
	}
	public void setBank(String bank)
	{
		this.bank = bank;
	}
	public String getMail_address()
	{
		return mail_address;
	}
	public void setMail_address(String mailAddress)
	{
		mail_address = mailAddress;
	}
	public Date getCreate_time()
	{
		return create_time;
	}
	public void setCreate_time(Date createTime)
	{
		create_time = createTime;
	}
	public String getInvoice_status()
	{
		return invoice_status;
	}
	public void setInvoice_status(String invoiceStatus)
	{
		invoice_status = invoiceStatus;
	}
	public String getNotice_status()
	{
		return notice_status;
	}
	public void setNotice_status(String noticeStatus)
	{
		notice_status = noticeStatus;
	}

}