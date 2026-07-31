package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class PurchaseOrderDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer order_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String spec;
	private String unit;
	private Integer amount;
	private Integer remain_amount;
	private String price;
	private String money;
	private String finish_flag;
	private String memo;
	
	public Integer getOrder_id()
	{
		return order_id;
	}
	public void setOrder_id(Integer orderId)
	{
		order_id = orderId;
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
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}

	public Integer getAmount()
	{
		return amount;
	}
	public void setAmount(Integer amount)
	{
		this.amount = amount;
	}
	
	
	public Integer getRemain_amount()
	{
		return remain_amount;
	}
	public void setRemain_amount(Integer remainAmount)
	{
		remain_amount = remainAmount;
	}
	public String getMoney()
	{
		return money;
	}
	public void setMoney(String money)
	{
		this.money = money;
	}
	public String getPrice()
	{
		return price;
	}
	public void setPrice(String price)
	{
		this.price = price;
	}
	
	public String getFinish_flag()
	{
		return finish_flag;
	}
	public void setFinish_flag(String finishFlag)
	{
		finish_flag = finishFlag;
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
