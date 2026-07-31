package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class PurchaseReqDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer req_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String brand;
	private String spec;
	private Integer amount;
	private String unit;

	private String agency_code;
	private String agency_name;


	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((req_id == null) ? 0 : req_id.hashCode());
		result = prime * result + ((s_id == null) ? 0 : s_id.hashCode());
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
		PurchaseReqDetail other = (PurchaseReqDetail) obj;
		if (req_id == null)
		{
			if (other.req_id != null)
				return false;
		} else if (!req_id.equals(other.req_id))
			return false;
		if (s_id == null)
		{
			if (other.s_id != null)
				return false;
		} else if (!s_id.equals(other.s_id))
			return false;
		return true;
	}

	public Integer getReq_id()
	{
		return req_id;
	}

	public void setReq_id(Integer reqId)
	{
		req_id = reqId;
	}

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

	public String getBrand()
	{
		return brand;
	}

	public void setBrand(String brand)
	{
		this.brand = brand;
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

	
	
}
