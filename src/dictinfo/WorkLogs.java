package dictinfo;

import java.util.Date;
public class WorkLogs
{
	private int		id;
	private String	emp_code;
	private String	agency_code;
	private String	cont_code;
	private String	log_title;
	private String	log_content;
	private byte[]	attatch_ment;
	private String	longitude;
	private String	latitude;
	private Date create_time;
	private String attatch_url;
	private String attatch_type;
	public int getId()
	{
		return id;
	}
	public void setId(int id)
	{
		this.id = id;
	}
	public String getEmp_code()
	{
		return emp_code;
	}
	public void setEmp_code(String empCode)
	{
		emp_code = empCode;
	}
	public String getAgency_code()
	{
		return agency_code;
	}
	public void setAgency_code(String agencyCode)
	{
		agency_code = agencyCode;
	}
	public String getCont_code()
	{
		return cont_code;
	}
	public void setCont_code(String contCode)
	{
		cont_code = contCode;
	}
	public String getLog_title()
	{
		return log_title;
	}
	public void setLog_title(String logTitle)
	{
		log_title = logTitle;
	}
	public String getLog_content()
	{
		return log_content;
	}
	public void setLog_content(String logContent)
	{
		log_content = logContent;
	}
	public byte[] getAttatch_ment()
	{
		return attatch_ment;
	}
	public void setAttatch_ment(byte[] attatchMent)
	{
		attatch_ment = attatchMent;
	}
	public String getLongitude()
	{
		return longitude;
	}
	public void setLongitude(String longitude)
	{
		this.longitude = longitude;
	}
	public String getLatitude()
	{
		return latitude;
	}
	public void setLatitude(String latitude)
	{
		this.latitude = latitude;
	}
	public Date getCreate_time()
	{
		return create_time;
	}
	public void setCreate_time(Date createTime)
	{
		create_time = createTime;
	}
	public String getAttatch_url()
	{
		return attatch_url;
	}
	public void setAttatch_url(String attatchUrl)
	{
		attatch_url = attatchUrl;
	}
	public String getAttatch_type()
	{
		return attatch_type;
	}
	public void setAttatch_type(String attatchType)
	{
		attatch_type = attatchType;
	}

}
