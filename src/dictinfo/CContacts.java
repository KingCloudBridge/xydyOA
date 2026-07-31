package dictinfo;

public class CContacts implements java.io.Serializable
{
	/**
	 * 表c_contacts实体类
	 * 
	 * @author Pumbaa 2015-5-15 16:58:58
	 */
	private static final long	serialVersionUID	= 1L;
	
	private String				cont_code;
	private String				cont_name;
	private String				cont_level;
	private String				cont_gender;
	private String				cont_company;
	private String				cont_postion;
	private String				cont_phone;
	private String				cont_email;
	private String				cont_address;
	private String				cont_others;
	private String				py_code;
	private String				status;
	
	public CContacts()
	{
		super();
	}
	
	public String getCont_code()
	{
		return cont_code;
	}
	
	public void setCont_code(String contCode)
	{
		cont_code = contCode;
	}
	
	public String getCont_name()
	{
		return cont_name;
	}
	
	public void setCont_name(String contName)
	{
		cont_name = contName;
	}
	
	public String getCont_level()
	{
		return cont_level;
	}
	
	public void setCont_level(String contLevel)
	{
		cont_level = contLevel;
	}
	
	public String getCont_gender()
	{
		return cont_gender;
	}
	
	public void setCont_gender(String contGender)
	{
		cont_gender = contGender;
	}
	
	public String getCont_company()
	{
		return cont_company;
	}
	
	public void setCont_company(String contCompany)
	{
		cont_company = contCompany;
	}
	
	public String getCont_postion()
	{
		return cont_postion;
	}
	
	public void setCont_postion(String contPostion)
	{
		cont_postion = contPostion;
	}
	
	public String getCont_phone()
	{
		return cont_phone;
	}
	
	public void setCont_phone(String contPhone)
	{
		cont_phone = contPhone;
	}
	
	public String getCont_email()
	{
		return cont_email;
	}
	
	public void setCont_email(String contEmail)
	{
		cont_email = contEmail;
	}
	
	public String getCont_address()
	{
		return cont_address;
	}
	
	public void setCont_address(String contAddress)
	{
		cont_address = contAddress;
	}
	
	public String getCont_others()
	{
		return cont_others;
	}
	
	public void setCont_others(String contOthers)
	{
		cont_others = contOthers;
	}
	
	public String getPy_code()
	{
		return py_code;
	}
	
	public void setPy_code(String pyCode)
	{
		py_code = pyCode;
	}
	
	public String getStatus()
	{
		return status;
	}
	
	public void setStatus(String status)
	{
		this.status = status;
	}
	
}
