package dictinfo;

public class CAgency implements java.io.Serializable
{
	/**
	 * 表c_hosp_info实体类
	 * @author aaron
	 * @date : 2015-5-20 下午06:10:08
	 */
	private static final long	serialVersionUID	= 1L;
	
	private String 	agency_code;
	private String	agency_name;
	private String	agency_alias;
	private String	agency_address;
	
	private String bill_name;
	private String bill_type;
	private String express_address;
	private String phone;
	private String  relationship;
	
	private String	agency_province;
	private String	agency_city;
	
	private String	agency_info;
	private String	agency_zip_code;
	private String	agency_url;
	private	String	official_accounts;
	private String	agency_type;
	private String	py_code;
	private String  status;
	private String is_public;


	
	private String  bank;
	private String  account;
	private String  fax;
	
	private String memo;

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

	public String getAgency_alias()
	{
		return agency_alias;
	}

	public void setAgency_alias(String agencyAlias)
	{
		agency_alias = agencyAlias;
	}

	public String getAgency_address()
	{
		return agency_address;
	}

	public void setAgency_address(String agencyAddress)
	{
		agency_address = agencyAddress;
	}

	public String getBill_name()
	{
		return bill_name;
	}

	public void setBill_name(String billName)
	{
		bill_name = billName;
	}

	public String getBill_type()
	{
		return bill_type;
	}

	public void setBill_type(String billType)
	{
		bill_type = billType;
	}

	public String getExpress_address()
	{
		return express_address;
	}

	public void setExpress_address(String expressAddress)
	{
		express_address = expressAddress;
	}

	public String getPhone()
	{
		return phone;
	}

	public void setPhone(String phone)
	{
		this.phone = phone;
	}

	public String getAgency_province()
	{
		return agency_province;
	}

	public void setAgency_province(String agencyProvince)
	{
		agency_province = agencyProvince;
	}

	public String getAgency_city()
	{
		return agency_city;
	}

	public void setAgency_city(String agencyCity)
	{
		agency_city = agencyCity;
	}

	public String getAgency_info()
	{
		return agency_info;
	}

	public void setAgency_info(String agencyInfo)
	{
		agency_info = agencyInfo;
	}

	public String getAgency_zip_code()
	{
		return agency_zip_code;
	}

	public void setAgency_zip_code(String agencyZipCode)
	{
		agency_zip_code = agencyZipCode;
	}

	public String getAgency_url()
	{
		return agency_url;
	}

	public void setAgency_url(String agencyUrl)
	{
		agency_url = agencyUrl;
	}

	public String getOfficial_accounts()
	{
		return official_accounts;
	}

	public void setOfficial_accounts(String officialAccounts)
	{
		official_accounts = officialAccounts;
	}

	public String getAgency_type()
	{
		return agency_type;
	}

	public void setAgency_type(String agencyType)
	{
		agency_type = agencyType;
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

	public String getIs_public()
	{
		return is_public;
	}

	public void setIs_public(String isPublic)
	{
		is_public = isPublic;
	}



	public String getRelationship()
	{
		return relationship;
	}

	public void setRelationship(String relationship)
	{
		this.relationship = relationship;
	}

	public String getBank()
	{
		return bank;
	}

	public void setBank(String bank)
	{
		this.bank = bank;
	}

	public String getAccount()
	{
		return account;
	}

	public void setAccount(String account)
	{
		this.account = account;
	}

	public String getFax()
	{
		return fax;
	}

	public void setFax(String fax)
	{
		this.fax = fax;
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