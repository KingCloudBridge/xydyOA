package dictinfo;



public class ZdProject implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private String				code;
	private String				name;
	private String				product_manufacturers;
	private String				agency_auth;
	private String				memo;
	private String				py_code;
	private String				d_code;
	private String				deleted_flag;
	public ZdProject()
	{
	}

	public String getCode()
	{
		return code;
	}

	public void setCode(String code)
	{
		this.code = code;
	}

	public String getName()
	{
		return name;
	}

	public void setName(String name)
	{
		this.name = name;
	}

	public String getProduct_manufacturers()
	{
		return product_manufacturers;
	}

	public void setProduct_manufacturers(String productManufacturers)
	{
		product_manufacturers = productManufacturers;
	}

	public String getAgency_auth()
	{
		return agency_auth;
	}

	public void setAgency_auth(String agencyAuth)
	{
		agency_auth = agencyAuth;
	}

	public String getMemo()
	{
		return memo;
	}

	public void setMemo(String memo)
	{
		this.memo = memo;
	}

	public String getPy_code()
	{
		return py_code;
	}

	public void setPy_code(String pyCode)
	{
		py_code = pyCode;
	}

	public String getD_code()
	{
		return d_code;
	}

	public void setD_code(String dCode)
	{
		d_code = dCode;
	}

	public String getDeleted_flag()
	{
		return deleted_flag;
	}

	public void setDeleted_flag(String deletedFlag)
	{
		deleted_flag = deletedFlag;
	}
	
	
	
}
