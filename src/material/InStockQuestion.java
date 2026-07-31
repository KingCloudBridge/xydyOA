package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class InStockQuestion implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer in_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String spec;
	private Integer actual_amount;
	private Integer order_amount;
	private Integer diffent_data;
	private String unit;
	private String stock_admin;
	private String stock_admin_name;
	private String memo;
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
	public Integer getActual_amount()
	{
		return actual_amount;
	}
	public void setActual_amount(Integer actualAmount)
	{
		actual_amount = actualAmount;
	}
	public Integer getOrder_amount()
	{
		return order_amount;
	}
	public void setOrder_amount(Integer orderAmount)
	{
		order_amount = orderAmount;
	}
	public Integer getDiffent_data()
	{
		return diffent_data;
	}
	public void setDiffent_data(Integer diffentData)
	{
		diffent_data = diffentData;
	}
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}
	public String getStock_admin()
	{
		return stock_admin;
	}
	public void setStock_admin(String stockAdmin)
	{
		stock_admin = stockAdmin;
	}
	public String getStock_admin_name()
	{
		return stock_admin_name;
	}
	public void setStock_admin_name(String stockAdminName)
	{
		stock_admin_name = stockAdminName;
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
