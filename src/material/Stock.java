package material;

public class Stock implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer s_id;
	private String kind;
	private String name;
	private String spec;
	private Integer amount;
	private String unit;
	private String lot_no;
	private String agency_code;
	private String agency_name;
	private String memo;
	public Integer getS_id()
	{
		return s_id;
	}
	public void setS_id(Integer sId)
	{
		s_id = sId;
	}
	public String getKind()
	{
		return kind;
	}
	public void setKind(String kind)
	{
		this.kind = kind;
	}
	public String getName()
	{
		return name;
	}
	public void setName(String name)
	{
		this.name = name;
	}
	public String getSpec()
	{
		return spec;
	}
	public void setSpec(String spec)
	{
		this.spec = spec;
	}
	public Integer getAmount()
	{
		return amount;
	}
	public void setAmount(Integer amount)
	{
		this.amount = amount;
	}
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}
	public String getLot_no()
	{
		return lot_no;
	}
	public void setLot_no(String lotNo)
	{
		lot_no = lotNo;
	}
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
	public String getMemo()
	{
		return memo;
	}
	public void setMemo(String memo)
	{
		this.memo = memo;
	}
	
	
	
}
