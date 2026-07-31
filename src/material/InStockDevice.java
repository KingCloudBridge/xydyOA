package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class InStockDevice implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer in_id;
	private Integer s_id;
	private String serial_number;
	private String kind;
	private String name;
	private String spec;
	private Integer amount;
	private String unit;
	public Integer getIn_id()
	{
		return in_id;
	}
	public void setIn_id(Integer inId)
	{
		in_id = inId;
	}
	public Integer getS_id()
	{
		return s_id;
	}
	public void setS_id(Integer sId)
	{
		s_id = sId;
	}
	public String getSerial_number()
	{
		return serial_number;
	}
	public void setSerial_number(String serialNumber)
	{
		serial_number = serialNumber;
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

	
	
	
}
