package market;

import java.util.Date;

public class AgencyAuth implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private String agency_code;
    private String prj_code;
    private String auth_type;
    private Date auth_bdate; 
    private Date auth_edate; 
    private String auth_content;
    private String auth_desc;
    private byte[] auth_img;
    private String sign_emp;
    private Date sign_date;
    private String delivery_info;
    private String request_emp;
    private Date request_date;
    
    public AgencyAuth()
    {
    }
    
    @Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((agency_code == null) ? 0 : agency_code.hashCode());
		result = prime * result + ((prj_code == null) ? 0 : prj_code.hashCode());
		return result;
	}
	
	@Override
	public boolean equals(Object obj)
	{
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		AgencyAuth other = (AgencyAuth) obj;
		if (agency_code == null)
		{
			if (other.agency_code != null)
				return false;
		} else if (!agency_code.equals(other.agency_code))
			return false;
		if (prj_code == null)
		{
			if (other.prj_code != null)
				return false;
		} else if (!prj_code.equals(other.prj_code))
			return false;
		return true;
	}
    
    public String getAgency_code()
    {
        return agency_code;
    }
    public void setAgency_code(String agencyCode)
    {
        agency_code = agencyCode;
    }
    public String getPrj_code()
    {
        return prj_code;
    }
    public void setPrj_code(String prjCode)
    {
        prj_code = prjCode;
    }
    public String getAuth_type()
    {
        return auth_type;
    }
    public void setAuth_type(String authType)
    {
        auth_type = authType;
    }
    public Date getAuth_bdate()
    {
        return auth_bdate;
    }
    public void setAuth_bdate(Date authBdate)
    {
        auth_bdate = authBdate;
    }
    public Date getAuth_edate()
    {
        return auth_edate;
    }
    public void setAuth_edate(Date authEdate)
    {
        auth_edate = authEdate;
    }
    public String getAuth_content()
    {
        return auth_content;
    }
    public void setAuth_content(String authContent)
    {
        auth_content = authContent;
    }
    public String getAuth_desc()
    {
        return auth_desc;
    }
    public void setAuth_desc(String authDesc)
    {
        auth_desc = authDesc;
    }
    public byte[] getAuth_img()
    {
        return auth_img;
    }
    public void setAuth_img(byte[] authImg)
    {
        auth_img = authImg;
    }
    public String getSign_emp()
    {
        return sign_emp;
    }
    public void setSign_emp(String signEmp)
    {
        sign_emp = signEmp;
    }

    public Date getSign_date()
    {
        return sign_date;
    }
    public void setSign_date(Date signDate)
    {
        sign_date = signDate;
    }
    public String getDelivery_info()
    {
        return delivery_info;
    }
    public void setDelivery_info(String deliveryInfo)
    {
        delivery_info = deliveryInfo;
    }

	public String getRequest_emp() {
		return request_emp;
	}

	public void setRequest_emp(String requestEmp) {
		request_emp = requestEmp;
	}

	public Date getRequest_date() {
		return request_date;
	}

	public void setRequest_date(Date requestDate) {
		request_date = requestDate;
	}
}
