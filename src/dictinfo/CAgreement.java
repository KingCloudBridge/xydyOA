package dictinfo;

import java.util.Date;

public class CAgreement implements java.io.Serializable
{
	/**
	 * 表c_agreement实体类
	 * 
	 * @author Pumbaa 2015-5-15 17:05:24
	 */
	private static final long serialVersionUID = 1L;

	private String agree_code;
	private String agree_title;
	private String agree_content;
	private byte[] agree_img;
	private String agree_agency;
	private String sign_emp;
	private Date sign_date;
	private Date begin_date;
	private Date end_date;
	private String grant_type;
	private String prj_code;
	private String contact_code1;
	private String contact_code2;
	private String memo;

	public CAgreement()
	{
		super();
	}

	public String getAgree_code()
	{
		return agree_code;
	}

	public void setAgree_code(String agreeCode)
	{
		agree_code = agreeCode;
	}

	public String getAgree_title()
	{
		return agree_title;
	}

	public void setAgree_title(String agreeTitle)
	{
		agree_title = agreeTitle;
	}

	public String getAgree_content()
	{
		return agree_content;
	}

	public void setAgree_content(String agreeContent)
	{
		agree_content = agreeContent;
	}

	public byte[] getAgree_img()
	{
		return agree_img;
	}

	public void setAgree_img(byte[] agreeImg)
	{
		agree_img = agreeImg;
	}

	public String getAgree_agency()
	{
		return agree_agency;
	}

	public void setAgree_agency(String agreeAgency)
	{
		agree_agency = agreeAgency;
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

	public Date getBegin_date()
	{
		return begin_date;
	}

	public void setBegin_date(Date beginDate)
	{
		begin_date = beginDate;
	}

	public Date getEnd_date()
	{
		return end_date;
	}

	public void setEnd_date(Date endDate)
	{
		end_date = endDate;
	}

	public String getGrant_type()
	{
		return grant_type;
	}

	public void setGrant_type(String grantType)
	{
		grant_type = grantType;
	}

	public String getPrj_code()
	{
		return prj_code;
	}

	public void setPrj_code(String prjCode)
	{
		prj_code = prjCode;
	}

	public String getContact_code1()
	{
		return contact_code1;
	}

	public void setContact_code1(String contactCode1)
	{
		contact_code1 = contactCode1;
	}

	public String getContact_code2()
	{
		return contact_code2;
	}

	public void setContact_code2(String contactCode2)
	{
		contact_code2 = contactCode2;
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
