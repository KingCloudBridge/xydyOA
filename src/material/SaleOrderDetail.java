package material;

import java.math.BigDecimal;
import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class SaleOrderDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer sorder_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String alias;
	private String spec;
	private Integer amount;
	private Integer remain_amount;
	private String unit;
	private BigDecimal price;
	private BigDecimal money;
	private String finish_flag;
	private Date   order_time;
	private String memo;
	public Integer getSorder_id()
	{
		return sorder_id;
	}
	public void setSorder_id(Integer sorderId)
	{
		sorder_id = sorderId;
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
	
	public String getAlias()
	{
		return alias;
	}
	public void setAlias(String alias)
	{
		this.alias = alias;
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
	public Integer getRemain_amount()
	{
		return remain_amount;
	}
	public void setRemain_amount(Integer remainAmount)
	{
		remain_amount = remainAmount;
	}
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}
	
	public BigDecimal getPrice()
	{
		return price;
	}
	public void setPrice(BigDecimal price)
	{
		this.price = price;
	}
	public BigDecimal getMoney()
	{
		return money;
	}
	public void setMoney(BigDecimal money)
	{
		this.money = money;
	}
	public String getFinish_flag()
	{
		return finish_flag;
	}
	public void setFinish_flag(String finishFlag)
	{
		finish_flag = finishFlag;
	}
	
	public Date getOrder_time()
	{
		return order_time;
	}
	public void setOrder_time(Date orderTime)
	{
		order_time = orderTime;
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
