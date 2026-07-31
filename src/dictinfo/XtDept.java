package dictinfo;



public class XtDept implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private String				code;
	private String				name;
	private String				py_code;
	private String				d_code;
	private String				deleted_flag;
	private String 				manager;
	private Integer 			ref_wx;
	public XtDept()
	{
	}
	
	public XtDept(String name, String deleted_flag)
	{
		this.name = name;
		this.deleted_flag = deleted_flag;
	}
	
	public XtDept(String name, String py_code, String d_code, String deleted_flag)
	{
		this.name = name;
		this.py_code = py_code;
		this.d_code = d_code;
		this.deleted_flag = deleted_flag;
	}
	
	public String getCode()
	{
		return this.code;
	}
	
	public void setCode(String code)
	{
		this.code = code;
	}
	
	public String getName()
	{
		return this.name;
	}
	
	public void setName(String name)
	{
		this.name = name;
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

	public String getManager()
	{
		return manager;
	}

	public void setManager(String manager)
	{
		this.manager = manager;
	}

	public Integer getRef_wx()
	{
		return ref_wx;
	}

	public void setRef_wx(Integer refWx)
	{
		ref_wx = refWx;
	}
	
}
