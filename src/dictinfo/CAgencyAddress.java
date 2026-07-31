package dictinfo;


public class CAgencyAddress implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String agency_code;
	private Integer serial_id;
	private String hosp_name;
	private String address;
	private String relationship;
	private String tel;
	private String memo;
	public String getAgency_code()
	{
		return agency_code;
	}
	public void setAgency_code(String agencyCode)
	{
		agency_code = agencyCode;
	}
	public Integer getSerial_id()
	{
		return serial_id;
	}
	public void setSerial_id(Integer serialId)
	{
		serial_id = serialId;
	}
	public String getHosp_name()
	{
		return hosp_name;
	}
	public void setHosp_name(String hospName)
	{
		hosp_name = hospName;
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
	public String getMemo()
	{
		return memo;
	}
	public void setMemo(String memo)
	{
		this.memo = memo;
	}
	
	
	
}